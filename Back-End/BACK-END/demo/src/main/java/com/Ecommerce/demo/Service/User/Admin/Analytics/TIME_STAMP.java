package com.Ecommerce.demo.Service.User.Admin.Analytics;

import com.Ecommerce.demo.Exception.Enum.TimeStampDoesNotExistException;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.Arrays;

@Getter
@RequiredArgsConstructor
public enum TIME_STAMP {
    LAST_3_MONTHS("Last 3 Months", "3m", 3),
    LAST_6_MONTHS("Last 6 Months", "6m", 6),
    LAST_12_MONTHS("Last 12 Months", "12m", 12),
    LAST_13_MONTHS("Last 13 Months", "13m", 13);

    private final String displayName;
    private final String shortLabel;
    private final int monthsBack;

    public LocalDateTime getStartDate() {
        return LocalDate.now().minusMonths(monthsBack).atStartOfDay();
    }

    public LocalDateTime getEndDate() {
        return LocalDate.now().atTime(LocalTime.MAX);
    }

    public static TIME_STAMP fromLabel(String timeStamp) {
        return Arrays.stream(TIME_STAMP.values())
                .filter(ts -> ts.displayName.equalsIgnoreCase(timeStamp) || ts.shortLabel.equalsIgnoreCase(timeStamp))
                .findFirst()
                .orElseThrow(() -> new TimeStampDoesNotExistException("Invalid time stamp: " + timeStamp));
    }
}
