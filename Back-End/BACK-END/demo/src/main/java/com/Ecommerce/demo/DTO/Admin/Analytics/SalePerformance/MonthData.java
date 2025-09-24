package com.Ecommerce.demo.DTO.Admin.Analytics.SalePerformance;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public final class MonthData {

    private final String month;
    private final double revenue;
    private final int orders;
    private final double averageOrderValue;
    private final int newCustomers;
}
