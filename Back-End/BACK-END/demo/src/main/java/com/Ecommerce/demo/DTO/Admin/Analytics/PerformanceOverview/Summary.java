package com.Ecommerce.demo.DTO.Admin.Analytics.PerformanceOverview;


import lombok.Data;
import lombok.RequiredArgsConstructor;

@Data
@RequiredArgsConstructor
public final class Summary {

    private final int totalCurrent;
    private final int totalPrevious;

    private final double growthRate;
    private final int averageCurrent;
    private final int averagePrevious;

    private final String formattedTotalCurrent;
    private final String formattedTotalPrevious;

    private final String formattedAverageCurrent;
    private final String formattedAveragePrevious;
}
