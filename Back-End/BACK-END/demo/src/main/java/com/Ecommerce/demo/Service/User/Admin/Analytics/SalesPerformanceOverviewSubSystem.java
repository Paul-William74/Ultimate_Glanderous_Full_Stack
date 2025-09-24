package com.Ecommerce.demo.Service.User.Admin.Analytics;

import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.DTO.Admin.Analytics.SalePerformance.MonthData;
import com.Ecommerce.demo.DTO.Admin.Analytics.SalePerformance.SalesPerformanceResponse;
import com.Ecommerce.demo.DTO.Admin.Analytics.SalePerformance.Summary;
import com.Ecommerce.demo.Model.Invoice.Invoice;
import com.Ecommerce.demo.Repository.Invoice.InvoiceRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import java.time.LocalDateTime;
import java.time.Year;
import java.time.Month;
import java.util.*;

@Component
@RequiredArgsConstructor
public class SalesPerformanceOverviewSubSystem {

    private final InvoiceRepo invoiceRepo;
    private final Formatter formatter;


    public ResponseEntity<?> getSalesPerformanceData() {
        try {
            // Get current year
            int currentYear = Year.now().getValue();


            double totalRevenue = 0;
            int totalOrders = 0;


            List<MonthData> monthDataList =  new LinkedList<>();
            for (int month = 1; month <= 12; month++) {
                LocalDateTime startOfMonth = LocalDateTime.of(currentYear, month, 1, 0, 0);
                LocalDateTime endOfMonth = startOfMonth.plusMonths(1).minusSeconds(1);

                // Get invoices for this month
                List<Invoice> monthlyInvoices = invoiceRepo.findInvoicesWithItemsByDateRange(startOfMonth, endOfMonth);

                // Calculate metrics for this month
                double monthlyRevenue = calculateMonthlyRevenue(monthlyInvoices);
                int monthlyOrders = monthlyInvoices.size();
                double avgOrderValue = monthlyOrders > 0 ? monthlyRevenue / monthlyOrders : 0;
                int newCustomers = calculateNewCustomers(monthlyInvoices);



                monthDataList.add(new MonthData(Month.of(month).toString().substring(0, 3), monthlyRevenue,
                        monthlyOrders, avgOrderValue, newCustomers));
                // Update totals
                totalRevenue += monthlyRevenue;
                totalOrders += monthlyOrders;
            }



            double averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

            // Calculate growth rate (current year vs previous year)
            double growthRate = calculateGrowthRate(currentYear);

            // Project next year's revenue
            double projectedRevenue = totalRevenue * (1 + (growthRate / 100));

            Summary summary = new Summary(totalRevenue, totalOrders, averageOrderValue,growthRate);

            SalesPerformanceResponse salesPerformanceResponse = new SalesPerformanceResponse(summary, formatter.getFormattedPrice(projectedRevenue));
            salesPerformanceResponse.getMonthlyData().addAll(monthDataList);
            return ResponseEntity.ok(salesPerformanceResponse);

        } catch (Exception e) {
            // Log error
            e.printStackTrace();
            return ResponseEntity.internalServerError().body("Error generating sales performance data");
        }
    }

    private double calculateMonthlyRevenue(List<Invoice> invoices) {
        return invoices.stream()
                .mapToDouble(Invoice::getInvoiceTotal)
                .sum();
    }

    private int calculateNewCustomers(List<Invoice> invoices) {

        //needs work icl
        return (int) invoices.stream()
                .map(Invoice::getCustomer)
                .distinct()
                .count();
    }

    private double calculateGrowthRate(int currentYear) {
        // Calculate revenue for current year
        double currentYearRevenue = getYearlyRevenue(currentYear);

        // Calculate revenue for previous year
        double previousYearRevenue = getYearlyRevenue(currentYear - 1);

        // Calculate growth rate
        if (previousYearRevenue == 0) return 0;
        return ((currentYearRevenue - previousYearRevenue) / previousYearRevenue) * 100;
    }

    private double getYearlyRevenue(int year) {
        LocalDateTime startOfYear = LocalDateTime.of(year, 1, 1, 0, 0);
        LocalDateTime endOfYear = LocalDateTime.of(year, 12, 31, 23, 59, 59);

        List<Invoice> yearlyInvoices = invoiceRepo.findInvoicesWithItemsByDateRange(startOfYear, endOfYear);

        return yearlyInvoices.stream()
                .mapToDouble(Invoice::getInvoiceTotal)
                .sum();
    }

}