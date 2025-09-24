package com.Ecommerce.demo.DTO.Admin.Analytics.PerformanceOverview;


import lombok.AllArgsConstructor;
import lombok.Data;

import java.util.LinkedList;
import java.util.List;

@Data
@AllArgsConstructor
public final class MetricData {
    private final List<Double> current = new LinkedList<>();
    private final List<Double> previous = new LinkedList<>();
}
