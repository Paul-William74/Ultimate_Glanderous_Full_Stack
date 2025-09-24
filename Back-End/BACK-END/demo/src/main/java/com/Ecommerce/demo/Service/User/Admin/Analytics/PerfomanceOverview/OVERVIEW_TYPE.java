package com.Ecommerce.demo.Service.User.Admin.Analytics.PerfomanceOverview;

import lombok.Getter;

import java.util.Arrays;

@Getter
public enum OVERVIEW_TYPE {

    ORDERS("Orders"),
    REVENUE("Revenue"),
    AVERAGE_ORDER_VALUE("Average Order Value");

    private final String label;

    OVERVIEW_TYPE(String label) {
        this.label = label;
    }

    public static OVERVIEW_TYPE fromLabel(String type) {
        return Arrays.stream(OVERVIEW_TYPE.values())
                .filter(overviewType ->
                        overviewType.label.equalsIgnoreCase(type))
                .findFirst()
                .orElseThrow(() -> new IllegalArgumentException(STR."Illegal Argument: \{type}"));
    }
}
