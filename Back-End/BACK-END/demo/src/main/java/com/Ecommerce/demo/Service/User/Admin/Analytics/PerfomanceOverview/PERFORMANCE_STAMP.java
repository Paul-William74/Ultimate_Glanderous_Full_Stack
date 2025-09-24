package com.Ecommerce.demo.Service.User.Admin.Analytics.PerfomanceOverview;

import lombok.Getter;

import java.time.LocalDateTime;


@Getter
public enum PERFORMANCE_STAMP {
    MONTHLY("month", "This Month") {
        public LocalDateTime getStartDate() { return LocalDateTime.now().minusMonths(1); }
        public LocalDateTime getEndDate() { return LocalDateTime.now(); }
    },

    QUARTERLY("quarter", "This Quarter") {
        public LocalDateTime getStartDate() { return LocalDateTime.now().minusMonths(3); }
        public LocalDateTime getEndDate() { return LocalDateTime.now(); }
    },


    BI_ANNUALLY("biannual", "Last 6 Months") {
        public LocalDateTime getStartDate() { return LocalDateTime.now().minusMonths(6); }
        public LocalDateTime getEndDate() { return LocalDateTime.now(); }
    },

    YEAR_TO_DATE("ytd", "Year to Date") {
        public LocalDateTime getStartDate() { return LocalDateTime.now().minusYears(1); }
        public LocalDateTime getEndDate() { return LocalDateTime.now(); }
    };


    private final String code;
    private final String displayName;

    PERFORMANCE_STAMP(String code, String displayName) {
        this.code = code;
        this.displayName = displayName;
    }

    public String getCode() { return code; }
    public String getDisplayName() { return displayName; }

    public abstract LocalDateTime getStartDate();
    public abstract LocalDateTime getEndDate();

    public static PERFORMANCE_STAMP fromDisplayName(String displayName) {
        for (PERFORMANCE_STAMP stamp : values()) {
            if (stamp.displayName.equalsIgnoreCase(displayName)) {
                return stamp;
            }
        }
        throw new IllegalArgumentException("No PERFORMANCE_STAMP found with display name: " + displayName);
    }
}