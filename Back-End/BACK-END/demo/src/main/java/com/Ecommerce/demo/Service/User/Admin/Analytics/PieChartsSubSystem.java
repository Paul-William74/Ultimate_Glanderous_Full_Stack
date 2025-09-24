package com.Ecommerce.demo.Service.User.Admin.Analytics;

import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.DTO.Admin.Analytics.PieCharts.SaleByCategory;
import com.Ecommerce.demo.DTO.Admin.Analytics.PieCharts.SaleByMaterial;
import com.Ecommerce.demo.Model.Invoice.Invoice;
import com.Ecommerce.demo.Model.Invoice.InvoiceItem;
import com.Ecommerce.demo.Model.Product.JEWELERY_TYPE;
import com.Ecommerce.demo.Repository.Invoice.InvoiceRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class PieChartsSubSystem {

    private final Formatter formatter;
    private final InvoiceRepo invoiceRepo;



    public ResponseEntity<?> getSalesByCategory(String timeStamp) {
        TIME_STAMP time_stamp = TIME_STAMP.fromLabel(timeStamp);
        LocalDateTime now = time_stamp.getEndDate();
        LocalDateTime backtrackPeriod = time_stamp.getStartDate();

        List<Invoice> invoiceList = this.invoiceRepo.findInvoicesWithItemsByDateRange(backtrackPeriod, now);


        // Calculate sales for each category
        List<SaleByCategory> salesByCategory = Arrays.stream(JEWELERY_TYPE.values())
                .map(type -> calculateSalesForCategory(type, invoiceList, backtrackPeriod, now))
                .collect(Collectors.toList());

        return ResponseEntity.ok(salesByCategory);
    }



    public ResponseEntity<?> getSalesByMaterial(String timeStamp) {
        TIME_STAMP time_stamp = TIME_STAMP.fromLabel(timeStamp);
        LocalDateTime now = time_stamp.getEndDate();
        LocalDateTime backtrackPeriod = time_stamp.getStartDate();

        List<Invoice> invoiceList = this.invoiceRepo.findInvoicesWithItemsByDateRange(backtrackPeriod, now);

        // Calculate sales for each material
        List<SaleByMaterial> salesByMaterial = invoiceList.stream()
                .flatMap(invoice -> invoice.getInvoiceItems().stream())
                .collect(Collectors.groupingBy(
                        item -> item.getCartItem().getProductPrice().getMaterial(),
                        Collectors.summingDouble(item -> item.getCartItem().getSubTotal())
                ))
                .entrySet().stream()
                .map(entry -> {
                    String material = entry.getKey().getLabel();
                    double totalRevenue = entry.getValue();
                    double percentage = (totalRevenue / calculateTotalRevenue(invoiceList)) * 100;
                    percentage = Math.round(percentage);

                    String trend = calculateMaterialTrend(material, invoiceList, backtrackPeriod, now);

                    return new SaleByMaterial(
                            material,
                            STR."\{percentage} %",
                            formatter.getFormattedPrice(totalRevenue),
                            totalRevenue,
                            trend
                    );
                })
                .collect(Collectors.toList());

        return ResponseEntity.ok(salesByMaterial);
    }

    private String calculateMaterialTrend(String material, List<Invoice> currentInvoices,
                                          LocalDateTime currentStart, LocalDateTime currentEnd) {
        // Calculate previous period dates
        long daysBetween = java.time.Duration.between(currentStart, currentEnd).toDays();
        LocalDateTime previousStart = currentStart.minusDays(daysBetween + 1);
        LocalDateTime previousEnd = currentStart.minusSeconds(1);

        // Get invoices for previous period
        List<Invoice> previousInvoices = invoiceRepo.findInvoicesWithItemsByDateRange(previousStart, previousEnd);

        // Calculate current period revenue for this material
        double currentRevenue = calculateMaterialRevenue(material, currentInvoices);

        // Calculate previous period revenue for this material
        double previousRevenue = calculateMaterialRevenue(material, previousInvoices);

        if (previousRevenue == 0)
            return currentRevenue > 0 ? "up" : "stable";

        double percentageChange = ((currentRevenue - previousRevenue) / previousRevenue) * 100;

        if (percentageChange > 5)
            return "up";
        else if (percentageChange < -5)
            return "down";
        else
            return "stable";
    }

    private double calculateMaterialRevenue(String material, List<Invoice> invoices) {
        return invoices.stream()
                .flatMap(invoice -> invoice.getInvoiceItems().stream())
                .filter(item -> item.getCartItem()
                        .getProductPrice().getMaterial().getLabel().equals(material))
                .mapToDouble(item -> item.getCartItem().getSubTotal())
                .sum();
    }

    private SaleByCategory calculateSalesForCategory(JEWELERY_TYPE jeweleryType, List<Invoice> invoiceList,
                                                     LocalDateTime periodStart, LocalDateTime periodEnd) {
        List<InvoiceItem> filteredItems = invoiceList.stream()
                .flatMap(invoice -> invoice.getInvoiceItems().stream())
                .filter(item -> item.getCartItem()
                        .getProductPrice().getProduct()
                        .getJeweleryType().equals(jeweleryType))
                .toList();

        double totalRevenue = filteredItems.stream()
                .mapToDouble(item -> item.getCartItem().getSubTotal())
                .sum();


        double percentage = (totalRevenue / calculateTotalRevenue(invoiceList)) * 100;
        percentage = Math.round(percentage);

        String trend = calculateTrend(jeweleryType, invoiceList, periodStart, periodEnd);

        return new SaleByCategory(
                jeweleryType.getType(),
                STR."\{percentage} %",
                formatter.getFormattedPrice(totalRevenue),
                totalRevenue,
                trend
        );
    }

    private double calculateTotalRevenue(List<Invoice> invoiceList) {
        return invoiceList.stream()
                .flatMap(invoice -> invoice.getInvoiceItems().stream())
                .mapToDouble(item -> item.getCartItem().getSubTotal())
                .sum();
    }

    private String calculateTrend(JEWELERY_TYPE jeweleryType, List<Invoice> currentInvoices,
                                  LocalDateTime currentStart, LocalDateTime currentEnd) {
        // Calculate previous period dates
        long daysBetween = java.time.Duration.between(currentStart, currentEnd).toDays();
        LocalDateTime previousStart = currentStart.minusDays(daysBetween + 1);
        LocalDateTime previousEnd = currentStart.minusSeconds(1);

        // Get invoices for previous period
        List<Invoice> previousInvoices = invoiceRepo.findInvoicesWithItemsByDateRange(previousStart, previousEnd);

        // Calculate current period revenue for this category
        double currentRevenue = calculateCategoryRevenue(jeweleryType, currentInvoices);

        // Calculate previous period revenue for this category
        double previousRevenue = calculateCategoryRevenue(jeweleryType, previousInvoices);


        if (previousRevenue == 0)
            return currentRevenue > 0 ? "up" : "stable";


        double percentageChange = ((currentRevenue - previousRevenue) / previousRevenue) * 100;

        if (percentageChange > 5)
            return "up";
        else if (percentageChange < -5)
            return "down";
        else
            return "stable";

    }

    private double calculateCategoryRevenue(JEWELERY_TYPE jeweleryType, List<Invoice> invoices) {
        return invoices.stream()
                .flatMap(invoice -> invoice.getInvoiceItems().stream())
                .filter(item -> item.getCartItem()
                        .getProductPrice().getProduct()
                        .getJeweleryType().equals(jeweleryType))
                .mapToDouble(item -> item.getCartItem()
                        .getProductPrice().getBasePrice() * item.getCartItem().getQuantity())
                .sum();
    }
}
