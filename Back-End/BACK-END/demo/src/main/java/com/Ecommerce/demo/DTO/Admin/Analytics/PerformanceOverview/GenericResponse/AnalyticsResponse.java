package com.Ecommerce.demo.DTO.Admin.Analytics.PerformanceOverview.GenericResponse;


import com.Ecommerce.demo.DTO.Admin.Analytics.PerformanceOverview.Summary;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.LinkedList;
import java.util.List;

@Builder
@AllArgsConstructor
@NoArgsConstructor
@Data
public final class AnalyticsResponse {

    private List<String> labels = new LinkedList<>();
    private GenericMetricData currentAndPreviousRevenue;
    private Summary summary;

    public AnalyticsResponse(GenericMetricData currentAndPreviousRevenue, Summary summary) {
        this.summary = summary;
        this.currentAndPreviousRevenue = currentAndPreviousRevenue;
    }
}
