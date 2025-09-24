package com.Ecommerce.demo.Service.User.Admin.Analytics.PerfomanceOverview;

import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.Model.Invoice.Invoice;
import com.Ecommerce.demo.Repository.Invoice.InvoiceRepo;
import com.Ecommerce.demo.Service.User.Admin.Analytics.PerfomanceOverview.OrderOverviewSubSystem.OrderOverviewComponent;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;

import java.time.*;
import java.time.format.TextStyle;
import java.time.temporal.TemporalAdjusters;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Locale;

@Component
@RequiredArgsConstructor
public class PerformanceOverviewSubSystem {

    private final InvoiceRepo invoiceRepo;
    private final Formatter formatter;
    private final OrderOverviewComponent orderOverviewComponent;

    public ResponseEntity<?> getPerformanceRevenueOverview(String timeStamp, String metric, boolean compareToPrevious) {
        validateMetric(metric);

        PERFORMANCE_STAMP stamp = PERFORMANCE_STAMP.fromDisplayName(timeStamp);
        LocalDateTime currentStart = stamp.getStartDate();
        LocalDateTime currentEnd = stamp.getEndDate();

        List<Invoice> currentInvoices = fetchInvoices(currentStart, currentEnd);
        double currentTotal = calculateTotalRevenue(currentInvoices);

        double previousTotal = 0.0;
        List<Invoice> previousInvoices = new ArrayList<>();
        Period previousPeriod = null;

        if (compareToPrevious) {
            previousPeriod = calculatePreviousPeriod(currentStart, currentEnd);
            previousInvoices = fetchInvoices(previousPeriod.start(), previousPeriod.end());
            previousTotal = calculateTotalRevenue(previousInvoices);
        }

        double percentageChange = calculatePercentageChange(currentTotal, previousTotal);

        GraphData graphData = buildGraphData(
                metric, stamp, currentInvoices, previousInvoices,
                currentStart, currentEnd, previousPeriod, compareToPrevious
        );

        PerformanceSummary summary = buildSummary(currentTotal, previousTotal, percentageChange);

        return ResponseEntity.ok(new RevenueAnalyticsResponse(true, graphData, summary));
    }

    public ResponseEntity<?> getOrdersOverview(String timeStamp) {
        return orderOverviewComponent.getOrderOverview(timeStamp);
    }










    private void validateMetric(String metric) {
        if (!metric.equalsIgnoreCase("revenue")) {
            throw new IllegalArgumentException("Invalid metric: " + metric);
        }
    }

    private List<Invoice> fetchInvoices(LocalDateTime start, LocalDateTime end) {
        return invoiceRepo.findInvoicesWithItemsByDateRange(start, end);
    }

    private double calculateTotalRevenue(List<Invoice> invoices) {
        return invoices.stream()
                .mapToDouble(Invoice::getInvoiceTotal)
                .sum();
    }

    private Period calculatePreviousPeriod(LocalDateTime currentStart, LocalDateTime currentEnd) {
        Duration periodLength = Duration.between(currentStart, currentEnd);
        LocalDateTime previousEnd = currentStart.minusNanos(1);
        LocalDateTime previousStart = previousEnd.minus(periodLength);

        return new Period(previousStart, previousEnd);
    }

    private double calculatePercentageChange(double current, double previous) {
        if (previous == 0.0) {
            return current > 0.0 ? 100.0 : 0.0;
        }
        return ((current - previous) / previous) * 100;
    }

    private GraphData buildGraphData(String metric, PERFORMANCE_STAMP stamp,
                                     List<Invoice> currentInvoices, List<Invoice> previousInvoices,
                                     LocalDateTime currentStart, LocalDateTime currentEnd,
                                     Period previousPeriod, boolean compare) {

        List<PeriodRevenue> currentPeriodRevenues = splitInvoicesByPeriod(currentInvoices, currentStart, currentEnd, stamp);
        List<PeriodRevenue> previousPeriodRevenues = compare
                ? splitInvoicesByPeriod(previousInvoices, previousPeriod.start(), previousPeriod.end(), stamp)
                : new ArrayList<>();

        String[] labels = generateLabels(stamp, currentStart, currentEnd);

        double currentDatasetTotal = currentPeriodRevenues.stream().mapToDouble(PeriodRevenue::total).sum();
        double previousDatasetTotal = previousPeriodRevenues.stream().mapToDouble(PeriodRevenue::total).sum();

        double currentDatasetChange = calculatePercentageChange(currentDatasetTotal, previousDatasetTotal);

        GraphDataset currentDataset = buildDataset("Current Period", currentPeriodRevenues, labels, currentDatasetChange);
        GraphDataset previousDataset = compare
                ? buildDataset("Previous Period", previousPeriodRevenues, labels, 0.0) // Previous period has no change to compare against
                : null;

        List<GraphDataset> datasets = new ArrayList<>();
        datasets.add(currentDataset);
        if (previousDataset != null) {
            datasets.add(previousDataset);
        }

        return new GraphData(
                metric,
                stamp.getCode(),
                stamp.getDisplayName(),
                labels,
                datasets.toArray(new GraphDataset[0])
        );
    }

    private String[] generateLabels(PERFORMANCE_STAMP stamp, LocalDateTime start, LocalDateTime end) {
        List<String> labels = new ArrayList<>();

        switch (stamp) {
            case MONTHLY:
                // For monthly, generate week labels
                LocalDateTime cursor = start;
                int weekCount = 1;
                while (!cursor.isAfter(end)) {
                    labels.add(STR."Week \{weekCount}");
                    cursor = cursor.plusWeeks(1);
                    weekCount++;
                }
                break;

            case QUARTERLY:
                // For quarterly, generate month labels
                cursor = start;
                while (!cursor.isAfter(end)) {
                    labels.add(cursor.getMonth().getDisplayName(TextStyle.SHORT, Locale.ENGLISH));
                    cursor = cursor.plusMonths(1);
                }
                break;

            case BI_ANNUALLY:
                // For half-yearly, generate month labels
                cursor = start;
                while (!cursor.isAfter(end)) {
                    labels.add(cursor.getMonth().getDisplayName(TextStyle.SHORT, Locale.ENGLISH));
                    cursor = cursor.plusMonths(1);
                }
                break;

            case YEAR_TO_DATE:
                // For yearly, generate month labels
                cursor = start;
                while (!cursor.isAfter(end)) {
                    labels.add(cursor.getMonth().getDisplayName(TextStyle.SHORT, Locale.ENGLISH));
                    cursor = cursor.plusMonths(1);
                }
                break;

            default:
                // Default to weekly labels
                cursor = start;
                int defaultWeekCount = 1;
                while (!cursor.isAfter(end)) {
                    labels.add("Week " + defaultWeekCount);
                    cursor = cursor.plusWeeks(1);
                    defaultWeekCount++;
                }
        }

        return labels.toArray(new String[0]);
    }

    private GraphDataset buildDataset(String label, List<PeriodRevenue> periodRevenues, String[] labels, double percentageChange) {
        Double[] data = new Double[labels.length];

        // Initialize with zeros
        Arrays.fill(data, 0.0);

        // Fill in actual values by matching labels
        for (PeriodRevenue periodRevenue : periodRevenues) {
            for (int i = 0; i < labels.length; i++) {
                if (periodRevenue.label().equals(labels[i])) {
                    data[i] = periodRevenue.total();
                    break;
                }
            }
        }

        double total = periodRevenues.stream().mapToDouble(PeriodRevenue::total).sum();

        return new GraphDataset(label, data, total, STR."\{percentageChange}%");
    }

    private List<PeriodRevenue> splitInvoicesByPeriod(List<Invoice> invoices, LocalDateTime start, LocalDateTime end, PERFORMANCE_STAMP stamp) {
        List<PeriodRevenue> result = new ArrayList<>();

        switch (stamp) {
            case MONTHLY:
                // For monthly, split by weeks
                LocalDateTime cursor = start;
                int weekIndex = 1;
                while (cursor.isBefore(end)) {
                    LocalDateTime weekEnd = cursor.plusWeeks(1).minusNanos(1);
                    if (weekEnd.isAfter(end)) weekEnd = end;

                    double total = sumInvoicesBetween(invoices, cursor, weekEnd);
                    result.add(new PeriodRevenue("Week " + weekIndex, total));

                    cursor = cursor.plusWeeks(1);
                    weekIndex++;
                }
                break;

            default:
                // For quarterly, half-yearly, yearly: split by months
                cursor = start.withDayOfMonth(1);
                while (!cursor.isAfter(end)) {
                    LocalDateTime monthEnd = cursor.with(TemporalAdjusters.lastDayOfMonth()).with(LocalTime.MAX);
                    if (monthEnd.isAfter(end)) monthEnd = end;

                    double total = sumInvoicesBetween(invoices, cursor, monthEnd);
                    String monthLabel = cursor.getMonth().getDisplayName(TextStyle.SHORT, Locale.ENGLISH);
                    result.add(new PeriodRevenue(monthLabel, total));

                    cursor = cursor.plusMonths(1);
                }
        }

        return result;
    }

    private double sumInvoicesBetween(List<Invoice> invoices, LocalDateTime start, LocalDateTime end) {
        return invoices.stream()
                .filter(inv -> {
                    LocalDateTime createdAt = inv.getCreatedAt();
                    return (createdAt.isEqual(start) || createdAt.isAfter(start)) &&
                            (createdAt.isEqual(end) || createdAt.isBefore(end));
                })
                .mapToDouble(Invoice::getInvoiceTotal)
                .sum();
    }

    private PerformanceSummary buildSummary(double currentTotal, double previousTotal, double percentageChange) {
        return new PerformanceSummary(
                currentTotal,
                previousTotal,
                percentageChange,
                formatter.getFormattedPrice(currentTotal),
                formatter.getFormattedPrice(previousTotal)
        );
    }

    private record PeriodRevenue(String label, double total) {}
    private record Period(LocalDateTime start, LocalDateTime end) {}

    private record RevenueAnalyticsResponse(
            boolean success,
            GraphData graphData,
            PerformanceSummary summary
    ) {}

    private record GraphData(
            String metric,
            String code,
            String displayName,
            String[] labels,
            GraphDataset[] datasets
    ) {}

    private record GraphDataset(
            String label,
            Double[] data,
            double total,
            String percentageChange
    ) {}

    private record PerformanceSummary(
            double currentTotal,
            double previousTotal,
            double percentageChange,
            String formattedCurrentTotal,
            String formattedPreviousTotal
    ) {}

}