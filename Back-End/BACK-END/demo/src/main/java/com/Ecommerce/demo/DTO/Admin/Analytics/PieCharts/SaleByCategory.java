package com.Ecommerce.demo.DTO.Admin.Analytics.PieCharts;


import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public final class SaleByCategory {

    private final String category;
    private final String value;
    private final String revenue;
    private final Double revenueValue;
    private final String trend;

}
