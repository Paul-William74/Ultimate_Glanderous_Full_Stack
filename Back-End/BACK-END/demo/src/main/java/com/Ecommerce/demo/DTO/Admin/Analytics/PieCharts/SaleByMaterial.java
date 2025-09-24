package com.Ecommerce.demo.DTO.Admin.Analytics.PieCharts;


import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public final class SaleByMaterial {

    private final String material;
    private final String percentageValue;
    private final String revenue;
    private final Double revenueValue;
    private final String trend;
}
