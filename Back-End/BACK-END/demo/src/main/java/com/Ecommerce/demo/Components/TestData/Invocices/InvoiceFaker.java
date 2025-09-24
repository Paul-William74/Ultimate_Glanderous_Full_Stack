package com.Ecommerce.demo.Components.TestData.Invocices;

import com.Ecommerce.demo.Model.Cart.Cart;
import com.Ecommerce.demo.Model.Cart.CartItem;
import com.Ecommerce.demo.Model.Invoice.Invoice;
import com.Ecommerce.demo.Model.User.Address;
import com.Ecommerce.demo.Model.User.Customer;
import org.springframework.stereotype.Component;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.TemporalAdjusters;
import java.util.HashMap;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ThreadLocalRandom;

@Component
public class InvoiceFaker {

    // Keep track of daily sequence numbers for invoices
    private final Map<LocalDate, Integer> dailySequence = new HashMap<>();

    // Sales trend factors
    private final Map<LocalDate, Double> dailyTrendFactors = new HashMap<>();
    private final double baseSalesFactor = 1.0;
    private LocalDate trendStartDate;

    public InvoiceFaker() {
        // Initialize trend data from January 2024 to current date
        initializeTrendFactors();
    }

    public Invoice createInvoiceFromCart(Cart cart, Address address, LocalDateTime datetime) {
        Customer customer = cart.getCustomer();

        // Copy cart items to avoid modifying original cart
        List<CartItem> cartItems = new LinkedList<>(cart.getCartItemList());

        // Apply trend factor to invoice total
        double trendFactor = getTrendFactorForDate(datetime.toLocalDate());
        double invoiceTotal = cart.getTotal() * trendFactor;

        // Generate unique invoice number for this date
        String invoiceNumberFormat = generateInvoiceNumber(datetime);

        // Create Invoice object
        Invoice invoice = new Invoice(address, customer, cartItems, cart.getTotal(), invoiceTotal, cart);
        invoice.setInvoiceNumber(String.format("%03d", dailySequence.get(datetime.toLocalDate())));
        invoice.setInvoiceNumberFormat(invoiceNumberFormat);
        invoice.setCreatedAt(datetime);

        return invoice;
    }

    public LocalDateTime randomDateTimeInRange() {
        LocalDate startDate = LocalDate.of(2024, 1, 1);
        LocalDate endDate = LocalDate.now();

        // Ensure we don't generate dates in the future
        if (endDate.isAfter(LocalDate.now())) {
            endDate = LocalDate.now();
        }

        long startEpochDay = startDate.toEpochDay();
        long endEpochDay = endDate.toEpochDay();
        long randomDay = ThreadLocalRandom.current().nextLong(startEpochDay, endEpochDay + 1);

        LocalDate randomDate = LocalDate.ofEpochDay(randomDay);

        // Weight time toward business hours (9 AM - 5 PM)
        int hour = getWeightedHour();
        int minute = ThreadLocalRandom.current().nextInt(0, 60);
        int second = ThreadLocalRandom.current().nextInt(0, 60);

        return randomDate.atTime(hour, minute, second);
    }

    private int getWeightedMonth(int year) {
        double rand = ThreadLocalRandom.current().nextDouble();

        // For 2024, use full year weighting
        if (year == 2024) {
            // Seasonal weighting for 2024
            if (rand < 0.15) return 11; // November
            if (rand < 0.30) return 12; // December
            if (rand < 0.40) return 3;  // March
            if (rand < 0.50) return 4;  // April
            if (rand < 0.55) return 1;  // January (low)
            if (rand < 0.60) return 2;  // February (low)
            if (rand < 0.65) return 6;  // June (low)
            if (rand < 0.70) return 7;  // July (low)

            // Remaining months
            return ThreadLocalRandom.current().nextInt(1, 13);
        }

        // For current year, weight more heavily toward recent months
        int currentMonth = LocalDate.now().getMonthValue();
        if (rand < 0.35) return currentMonth; // Current month
        if (rand < 0.60) return Math.max(1, currentMonth - 1); // Previous month
        if (rand < 0.75) return Math.max(1, currentMonth - 2); // Two months back

        // For any remaining cases, use seasonal weighting
        if (rand < 0.80) return 11; // November
        if (rand < 0.85) return 12; // December
        if (rand < 0.90) return 3;  // March
        if (rand < 0.95) return 4;  // April

        return ThreadLocalRandom.current().nextInt(1, 13);
    }

    private int getWeightedDay(int year, int month, int daysInMonth) {
        double rand = ThreadLocalRandom.current().nextDouble();

        // Higher sales on weekends
        if (rand < 0.35) {
            // Find a valid weekend day for the given year and month
            for (int i = 0; i < 7; i++) {
                int candidateDay = ThreadLocalRandom.current().nextInt(1, daysInMonth + 1);
                try {
                    LocalDate date = LocalDate.of(year, month, candidateDay);
                    if (date.getDayOfWeek() == DayOfWeek.SATURDAY ||
                            date.getDayOfWeek() == DayOfWeek.SUNDAY) {
                        return candidateDay;
                    }
                } catch (Exception e) {
                    // Skip invalid dates and try again
                }
            }
            // Fallback: just return a valid random day
            return ThreadLocalRandom.current().nextInt(1, daysInMonth + 1);
        }

        // Higher sales around paydays (15th and end of month)
        if (rand < 0.50) {
            // 15th of the month (ensure it's valid)
            return Math.min(15, daysInMonth);
        }
        if (rand < 0.60) {
            // Last 3 days of month
            return daysInMonth - ThreadLocalRandom.current().nextInt(0, Math.min(3, daysInMonth));
        }

        // Regular weekday
        return ThreadLocalRandom.current().nextInt(1, daysInMonth + 1);
    }

    private int getWeightedHour() {
        double rand = ThreadLocalRandom.current().nextDouble();

        // Business hours (9 AM - 5 PM) have higher probability
        if (rand < 0.60) return ThreadLocalRandom.current().nextInt(9, 17);

        // Evening hours (6 PM - 9 PM)
        if (rand < 0.75) return ThreadLocalRandom.current().nextInt(18, 22);

        // Late night/early morning (less likely)
        return ThreadLocalRandom.current().nextInt(0, 24);
    }

    private String generateInvoiceNumber(LocalDateTime datetime) {
        LocalDate date = datetime.toLocalDate();
        int seq = dailySequence.getOrDefault(date, 0) + 1;
        dailySequence.put(date, seq);

        return String.format("INV-%s-%03d", date.format(DateTimeFormatter.ofPattern("yyyy-MM-dd")), seq);
    }

    private void initializeTrendFactors() {
        // Start from January 1, 2024
        trendStartDate = LocalDate.of(2024, 1, 1);
        LocalDate currentDate = LocalDate.now();

        // Initialize with base factor
        for (LocalDate date = trendStartDate;
             !date.isAfter(currentDate);
             date = date.plusDays(1)) {
            dailyTrendFactors.put(date, baseSalesFactor);
        }

        // Apply overall growth trend (approx 12% YoY)
        double growthRate = 0.12 / 365; // Daily growth rate
        for (LocalDate date = trendStartDate;
             !date.isAfter(currentDate);
             date = date.plusDays(1)) {
            long daysFromStart = java.time.temporal.ChronoUnit.DAYS.between(trendStartDate, date);
            double growthFactor = 1.0 + (growthRate * daysFromStart);
            dailyTrendFactors.put(date, dailyTrendFactors.get(date) * growthFactor);
        }

        // Apply seasonal patterns
        applySeasonalPatterns();

        // Apply day-of-week patterns (higher on weekends)
        applyDayOfWeekPatterns();

        // Apply special events (holidays, sales events)
        applySpecialEvents();

        // Add some random noise (±10%)
        addRandomNoise();
    }

    private void applySeasonalPatterns() {
        for (LocalDate date : dailyTrendFactors.keySet()) {
            double factor = dailyTrendFactors.get(date);
            int month = date.getMonthValue();
            int year = date.getYear();

            // Holiday season boost (Nov-Dec)
            if (month == 11 || month == 12) {
                // Stronger boost in December
                if (month == 12) {
                    // Ramp up throughout December
                    double decemberFactor = 1.0 + (0.8 * (date.getDayOfMonth() / 31.0));
                    factor *= Math.min(2.0, 1.4 * decemberFactor);
                } else {
                    factor *= 1.6; // 60% increase in November
                }
            }
            // Spring boost (Mar-Apr)
            else if (month == 3 || month == 4) {
                factor *= 1.3; // 30% increase
            }
            // Post-holiday slump (Jan-Feb)
            else if (month == 1 || month == 2) {
                // January is worse than February
                if (month == 1) {
                    // Recover throughout January
                    double recovery = 0.3 + (0.7 * (date.getDayOfMonth() / 31.0));
                    factor *= recovery;
                } else {
                    factor *= 0.8; // 20% decrease in February
                }
            }
            // Summer slump (Jun-Jul)
            else if (month == 6 || month == 7) {
                factor *= 0.8; // 20% decrease
            }
            // Back-to-school (August)
            else if (month == 8) {
                factor *= 1.2; // 20% increase
            }

            dailyTrendFactors.put(date, factor);
        }
    }

    private void applyDayOfWeekPatterns() {
        for (LocalDate date : dailyTrendFactors.keySet()) {
            double factor = dailyTrendFactors.get(date);
            DayOfWeek dayOfWeek = date.getDayOfWeek();

            // Higher sales on weekends
            if (dayOfWeek == DayOfWeek.SATURDAY || dayOfWeek == DayOfWeek.SUNDAY) {
                factor *= 1.4; // 40% increase
            }
            // Mid-week slump
            else if (dayOfWeek == DayOfWeek.TUESDAY || dayOfWeek == DayOfWeek.WEDNESDAY) {
                factor *= 0.9; // 10% decrease
            }
            // Friday is better than other weekdays
            else if (dayOfWeek == DayOfWeek.FRIDAY) {
                factor *= 1.1; // 10% increase
            }

            dailyTrendFactors.put(date, factor);
        }
    }

    private void applySpecialEvents() {
        // Apply for both 2024 and 2025
        for (int year = 2024; year <= LocalDate.now().getYear(); year++) {
            // Black Friday (last Friday of November)
            LocalDate blackFriday = LocalDate.of(year, 11, 1)
                    .with(TemporalAdjusters.lastInMonth(DayOfWeek.FRIDAY));
            if (!blackFriday.isBefore(trendStartDate) && !blackFriday.isAfter(LocalDate.now())) {
                dailyTrendFactors.put(blackFriday, dailyTrendFactors.get(blackFriday) * 2.5); // 150% increase

                // Also boost the surrounding days
                for (int i = -2; i <= 2; i++) {
                    if (i == 0) continue; // Skip Black Friday itself
                    LocalDate surroundingDate = blackFriday.plusDays(i);
                    if (!surroundingDate.isBefore(trendStartDate) && !surroundingDate.isAfter(LocalDate.now())) {
                        dailyTrendFactors.put(surroundingDate, dailyTrendFactors.get(surroundingDate) * 1.5);
                    }
                }
            }

            // Cyber Monday (Monday after Thanksgiving)
            LocalDate cyberMonday = blackFriday.plusDays(3);
            if (!cyberMonday.isBefore(trendStartDate) && !cyberMonday.isAfter(LocalDate.now())) {
                dailyTrendFactors.put(cyberMonday, dailyTrendFactors.get(cyberMonday) * 2.2); // 120% increase
            }

            // Prime Day (mid-July, approximate)
            LocalDate primeDay = LocalDate.of(year, 7, 15);
            if (!primeDay.isBefore(trendStartDate) && !primeDay.isAfter(LocalDate.now())) {
                dailyTrendFactors.put(primeDay, dailyTrendFactors.get(primeDay) * 1.8); // 80% increase
            }

            // Valentine's Day
            LocalDate valentines = LocalDate.of(year, 2, 14);
            if (!valentines.isBefore(trendStartDate) && !valentines.isAfter(LocalDate.now())) {
                dailyTrendFactors.put(valentines, dailyTrendFactors.get(valentines) * 1.5); // 50% increase
            }

            // Mother's Day (second Sunday of May)
            LocalDate mothersDay = LocalDate.of(year, 5, 1)
                    .with(TemporalAdjusters.dayOfWeekInMonth(2, DayOfWeek.SUNDAY));
            if (!mothersDay.isBefore(trendStartDate) && !mothersDay.isAfter(LocalDate.now())) {
                dailyTrendFactors.put(mothersDay, dailyTrendFactors.get(mothersDay) * 1.4);
            }

            // Father's Day (third Sunday of June)
            LocalDate fathersDay = LocalDate.of(year, 6, 1)
                    .with(TemporalAdjusters.dayOfWeekInMonth(3, DayOfWeek.SUNDAY));
            if (!fathersDay.isBefore(trendStartDate) && !fathersDay.isAfter(LocalDate.now())) {
                dailyTrendFactors.put(fathersDay, dailyTrendFactors.get(fathersDay) * 1.3);
            }
        }
    }

    private void addRandomNoise() {
        for (LocalDate date : dailyTrendFactors.keySet()) {
            double factor = dailyTrendFactors.get(date);
            // Add random noise between -10% and +10%
            double noise = 0.9 + (ThreadLocalRandom.current().nextDouble() * 0.2);
            dailyTrendFactors.put(date, factor * noise);
        }
    }

    private double getTrendFactorForDate(LocalDate date) {
        return dailyTrendFactors.getOrDefault(date, baseSalesFactor);
    }
}