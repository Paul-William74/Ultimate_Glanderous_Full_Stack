package com.Ecommerce.demo.DTO.Admin.Analytics.PerformanceOverview.Order;


import com.Ecommerce.demo.DTO.Admin.Analytics.PerformanceOverview.Summary;
import lombok.Data;
import lombok.RequiredArgsConstructor;

import java.util.LinkedList;
import java.util.List;

@Data
@RequiredArgsConstructor
public final class OrderOverviewResponse {

    private final OrderMetricData currentAndPreviousOrders;
    private final List<String> labels = new LinkedList<>();
    private final Summary summary;
}
