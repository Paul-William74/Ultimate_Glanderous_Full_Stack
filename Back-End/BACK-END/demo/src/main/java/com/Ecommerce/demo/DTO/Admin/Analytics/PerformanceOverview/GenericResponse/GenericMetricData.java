package com.Ecommerce.demo.DTO.Admin.Analytics.PerformanceOverview.GenericResponse;


import lombok.Data;
import lombok.RequiredArgsConstructor;

import java.util.LinkedList;
import java.util.List;

@RequiredArgsConstructor
@Data
public final class GenericMetricData {

    private List<Double> current = new LinkedList<>();
    private List<Double> previous = new LinkedList<>();
}
