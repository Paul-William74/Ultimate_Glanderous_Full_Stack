package com.Ecommerce.demo.DTO.Admin.Analytics.PerformanceOverview.Order;


import lombok.Data;

import java.util.LinkedList;
import java.util.List;

@Data
public final class OrderMetricData {

    private final List<Integer> current = new LinkedList<>();
    private final List<Integer> previous = new LinkedList<>();


}
