package com.Ecommerce.demo.Service.User.Admin.Dashboard;

import com.sun.nio.sctp.InvalidStreamException;
import lombok.Getter;

import java.util.Arrays;

@Getter
public enum METRIC_CARD {

    TOTAL_ORDERS("Total Orders"),
    CUSTOMERS("Customers"),
    REVENUE("Revenue"),
    SALE_REVENUE("Sale Revenue");

    private final String label;

    METRIC_CARD(String label) {
        this.label = label;
    }

    /**
     * Converts a string into a METRIC_CARD enum.
     * @param label The human-readable label (e.g. "Total Orders").
     * @return The METRIC_CARD enum.
     */
    public static METRIC_CARD fromLabel(String label){
        return Arrays.stream(METRIC_CARD.values())
                .filter(metricCard -> metricCard.getLabel().equalsIgnoreCase(label))
                .findFirst()
                .orElseThrow(() -> new InvalidStreamException(STR."Invalid metric: \{label}"));
    }
}
