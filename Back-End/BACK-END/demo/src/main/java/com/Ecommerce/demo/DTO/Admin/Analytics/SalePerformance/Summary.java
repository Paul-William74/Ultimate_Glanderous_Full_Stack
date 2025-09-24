package com.Ecommerce.demo.DTO.Admin.Analytics.SalePerformance;


import lombok.Data;
import lombok.RequiredArgsConstructor;

@Data
@RequiredArgsConstructor
public final class Summary {

    private final double totalRevenue;
    private final int totalOrders;
    private final double averageOrderValue;
    private final double growthRate;
}
