package com.Ecommerce.demo.DTO.Admin.Analytics.SalePerformance;

import lombok.Data;
import lombok.RequiredArgsConstructor;

import java.util.LinkedList;
import java.util.List;

@Data
@RequiredArgsConstructor
public final class SalesPerformanceResponse {

    private final List<MonthData> monthlyData = new LinkedList<>();
    private final Summary summary;
    private final String formattedPrediction;
}
