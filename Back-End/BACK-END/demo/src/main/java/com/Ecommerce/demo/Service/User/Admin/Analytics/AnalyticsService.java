package com.Ecommerce.demo.Service.User.Admin.Analytics;


import com.Ecommerce.demo.Service.User.Admin.Analytics.PerfomanceOverview.AverageOrderValueSubsystem.AverageOrderValueSubsystem;
import com.Ecommerce.demo.Service.User.Admin.Analytics.PerfomanceOverview.PerformanceOverviewSubSystem;
import com.Ecommerce.demo.Service.User.Admin.Analytics.PerfomanceOverview.RevenueOverviewSubsystem.RevenueOverviewSubsystem;
import com.Ecommerce.demo.Service.User.Admin.Analytics.Sales.SalesSubSystem;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.LinkedList;

@Service
@RequiredArgsConstructor
public class AnalyticsService {

    private final PieChartsSubSystem pieChartsSubSystem;
    private final PerformanceOverviewSubSystem performanceOverviewSubSystem;
    private final SalesSubSystem salesSubSystem;
    private final SalesPerformanceOverviewSubSystem salesPerformanceOverviewSubSystem;
    private final RevenueOverviewSubsystem revenueOverviewSubsystem;
    private final AverageOrderValueSubsystem averageOrderSubsystem;


    public ResponseEntity<?> getSalesByCategory(String timeStamp) {
        return pieChartsSubSystem.getSalesByCategory(timeStamp);
    }

    public ResponseEntity<?> getSalesByMaterial(String timeStamp) {
        return pieChartsSubSystem.getSalesByMaterial(timeStamp);
    }


    public ResponseEntity<?> getSalesPerformanceOverview() {
        return salesPerformanceOverviewSubSystem.getSalesPerformanceData();
    }

    public ResponseEntity<?> getCurrentTopSaleProducts() {
        return salesSubSystem.getCurrentTopSalesProducts();
    }

    public ResponseEntity<?> getOverview(String timeStamp, String overviewType) {
        if(overviewType.equalsIgnoreCase("Orders"))
            return performanceOverviewSubSystem.getOrdersOverview(timeStamp);
        return ResponseEntity.ok(new LinkedList<>());
    }


    public ResponseEntity<?> getPerformanceOverview(String timeStamp, String metric) {
        return switch (metric.toLowerCase()) {
            case "orders" -> performanceOverviewSubSystem.getOrdersOverview(timeStamp);
            case "revenue" -> revenueOverviewSubsystem.getRevenueOverview(timeStamp);
            case "aov", "average order value" -> averageOrderSubsystem.getAOVOverview(timeStamp);
            default -> ResponseEntity.badRequest().body(
                    String.format("Invalid metric '%s'. Supported: orders, revenue, aov", metric)
            );
        };
    }
}