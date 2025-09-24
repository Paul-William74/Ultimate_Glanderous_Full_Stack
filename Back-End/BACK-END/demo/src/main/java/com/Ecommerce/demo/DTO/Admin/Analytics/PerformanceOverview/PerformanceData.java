package com.Ecommerce.demo.DTO.Admin.Analytics.PerformanceOverview;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.RequiredArgsConstructor;

@Data
@RequiredArgsConstructor
public final class PerformanceData {
    private final MetricData revenue;
    private final OrderMetricData orders;
    private final MetricData profit;
    private final MetricData average;
}


