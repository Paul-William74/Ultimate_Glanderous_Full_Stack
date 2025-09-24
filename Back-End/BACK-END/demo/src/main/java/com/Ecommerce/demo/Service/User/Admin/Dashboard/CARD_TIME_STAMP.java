package com.Ecommerce.demo.Service.User.Admin.Dashboard;

import lombok.Getter;
import java.time.LocalDate;
import java.util.Arrays;

@Getter
public enum CARD_TIME_STAMP {

    LAST_7_DAYS("Last 7 Days") {
        @Override
        public LocalDate getStartDate() { return LocalDate.now().minusDays(7); }
    },
    LAST_30_DAYS("Last 30 Days") {
        @Override
        public LocalDate getStartDate() { return LocalDate.now().minusDays(30); }
    },
    LAST_60_DAYS("Last 60 Days") {
        @Override
        public LocalDate getStartDate() { return LocalDate.now().minusDays(60); }
    },
    YEAR_TO_DAYS("Year to Date") {
        @Override
        public LocalDate getStartDate() { return LocalDate.now().withDayOfYear(1); }
    };

    private final String label;

    CARD_TIME_STAMP(String label) {
        this.label = label;
    }

    /** Each enum dynamically calculates its start date. */
    public abstract LocalDate getStartDate();

    /** End date is always today for all cases. */
    public LocalDate getEndDate() {
        return LocalDate.now();
    }


    public static CARD_TIME_STAMP fromLabel(String label) throws IllegalArgumentException {
        return Arrays.stream(values())
                .filter(c -> c.getLabel().equalsIgnoreCase(label))
                .findFirst()
                .orElseThrow(() -> new IllegalArgumentException("Invalid range: " + label));
    }
}
