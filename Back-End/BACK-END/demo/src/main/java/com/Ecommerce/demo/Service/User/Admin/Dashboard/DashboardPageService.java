package com.Ecommerce.demo.Service.User.Admin.Dashboard;


import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.DTO.Admin.Dashboard.DashboardCard;
import com.Ecommerce.demo.DTO.Admin.Dashboard.DashboardReview;
import com.Ecommerce.demo.DTO.Admin.Orders.Order;
import com.Ecommerce.demo.DTO.Admin.Orders.OrderItem;
import com.Ecommerce.demo.DTO.Admin.Orders.TopPerforming;
import com.Ecommerce.demo.Mapper.Admin.OrderMapper;
import com.Ecommerce.demo.Mapper.Admin.RecentReviewsMapper;
import com.Ecommerce.demo.Mapper.Admin.TopPerformingMapper;
import com.Ecommerce.demo.Model.Invoice.Invoice;
import com.Ecommerce.demo.Model.Product.ProductPrice;
import com.Ecommerce.demo.Model.Review.Review;
import com.Ecommerce.demo.Repository.Invoice.InvoiceRepo;
import com.Ecommerce.demo.Repository.Review.ReviewRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class DashboardPageService {

    private final RecentReviewsMapper recentReviewsMapper;
    private final Formatter formatter;
    private final ReviewRepo reviewRepo;
    private final InvoiceRepo invoiceRepo;
    private final OrderMapper orderMapper;
    private final TopPerformingMapper topPerformingMapper;


    public ResponseEntity<?> getBalancedBestSellers(LocalTime localTime, int limit) {

        Map<ProductPrice, Integer> productPriceSales = new HashMap<>();
        Map<ProductPrice, Double> productPriceRevenue = new HashMap<>();

        for (Invoice invoice : invoiceRepo.findAll()) {
            invoice.getInvoiceItems().forEach(item -> {
                ProductPrice productPrice = item.getCartItem().getProductPrice();
                int quantity = item.getCartItem().getQuantity();

                // Track total quantity sold
                productPriceSales.merge(productPrice, quantity, Integer::sum);

                // Track total revenue
                double lineTotal = productPrice.getBasePrice() * quantity;
                productPriceRevenue.merge(productPrice, lineTotal, Double::sum);
            });
        }

        // Find max quantity and revenue for normalization
        int maxQuantity = productPriceSales.values().stream().max(Integer::compare).orElse(1);
        double maxRevenue = productPriceRevenue.values().stream().max(Double::compare).orElse(1.0);

        // Create a score map (weighted)
        Map<ProductPrice, Double> productScores = new HashMap<>();
        for (ProductPrice productPrice : productPriceSales.keySet()) {
            double normalizedQuantity = (double) productPriceSales.get(productPrice) / maxQuantity;
            double normalizedRevenue = productPriceRevenue.get(productPrice) / maxRevenue;

            double score = (normalizedQuantity * 0.5) + (normalizedRevenue * 0.5);
            productScores.put(productPrice, score);
        }

        List<ProductPrice> top3ProductPrices = productScores.entrySet().stream()
                .sorted((e1, e2) -> Double.compare(e2.getValue(), e1.getValue()))
                .limit(6)
                .map(Map.Entry::getKey)
                .toList();

        List<TopPerforming> top3Products = topPerformingMapper.mapTopPerformingProducts(
                top3ProductPrices,
                productPriceSales,
                productPriceRevenue
        );

        return ResponseEntity.ok(top3Products);
    }


    public ResponseEntity<?> getWorstSellers(LocalTime localTime, int limit) {

        Map<ProductPrice, Integer> productPriceSales = new HashMap<>();
        Map<ProductPrice, Double> productPriceRevenue = new HashMap<>();

        for (Invoice invoice : invoiceRepo.findAll()) {
            invoice.getInvoiceItems().forEach(item -> {
                ProductPrice productPrice = item.getCartItem().getProductPrice();
                int quantity = item.getCartItem().getQuantity();

                productPriceSales.merge(productPrice, quantity, Integer::sum);

                double lineTotal = productPrice.getBasePrice() * quantity;
                productPriceRevenue.merge(productPrice, lineTotal, Double::sum);
            });
        }

        int maxQuantity = productPriceSales.values().stream().max(Integer::compare).orElse(1);
        double maxRevenue = productPriceRevenue.values().stream().max(Double::compare).orElse(1.0);

        Map<ProductPrice, Double> productScores = new HashMap<>();
        for (ProductPrice productPrice : productPriceSales.keySet()) {
            double normalizedQuantity = (double) productPriceSales.get(productPrice) / maxQuantity;
            double normalizedRevenue = productPriceRevenue.get(productPrice) / maxRevenue;

            double score = (normalizedQuantity * 0.5) + (normalizedRevenue * 0.5);
            productScores.put(productPrice, score);
        }

        // First, find the top sellers (to exclude them)
        List<ProductPrice> topProducts = productScores.entrySet().stream()
                .sorted((e1, e2) -> Double.compare(e2.getValue(), e1.getValue()))
                .limit(limit)
                .map(Map.Entry::getKey)
                .toList();

        // Then, pick the worst sellers but exclude top ones
        List<ProductPrice> worstProducts = productScores.entrySet().stream()
                .filter(e -> !topProducts.contains(e.getKey()))
                .sorted(Map.Entry.comparingByValue()) // ascending
                .limit(limit)
                .map(Map.Entry::getKey)
                .toList();

        List<TopPerforming> worstPerformingDtos = topPerformingMapper.mapTopPerformingProducts(
                worstProducts,
                productPriceSales,
                productPriceRevenue
        );

        return ResponseEntity.ok(worstPerformingDtos);
    }


    public ResponseEntity<?> getRecentReviews() {
        List<Review> reviewList =   reviewRepo.findAllByOrderByCreatedAtDesc();

        List<DashboardReview> reviews = this.recentReviewsMapper.toDashboardReviews
                (reviewList.subList(0, Math.min(5, reviewList.size())));

        return ResponseEntity.ok(reviews);
    }


    public ResponseEntity<?> getRecentTransactions() {

        LocalDateTime todayAtStartOfDay = LocalDateTime.now().toLocalDate().atStartOfDay();

        List<Invoice> invoices = this.invoiceRepo.findInvoicesWithItemsByDateRange(todayAtStartOfDay, LocalDateTime.now());

        List<Order> orders = orderMapper.mapOrders(invoices);
        return ResponseEntity.ok(orders);
    }

    public ResponseEntity<?> getCardTimeStamps() {

        List<String> cartTimeStamps = Arrays.stream(CARD_TIME_STAMP.values())
                .map(CARD_TIME_STAMP::getLabel)
                .toList();
        return ResponseEntity.ok(cartTimeStamps);
    }

    public ResponseEntity<?> getCardsWithFilter(String timeStamp) {

        if(timeStamp == null)
            timeStamp = CARD_TIME_STAMP.LAST_30_DAYS.getLabel();
        try {
            CARD_TIME_STAMP time_stamp = CARD_TIME_STAMP.fromLabel(timeStamp);
            LocalDateTime startOfDay = time_stamp.getStartDate().atStartOfDay();
            LocalDateTime endOfDay = time_stamp.getEndDate().plusDays(1).atStartOfDay();

            List<Invoice> invoices = this.invoiceRepo.findInvoicesWithItemsByDateRange(startOfDay, endOfDay);

            long daysBetween = java.time.Duration.between(startOfDay, endOfDay).toDays();
            LocalDateTime prevStart = startOfDay.minusDays(daysBetween);
            LocalDateTime prevEnd = endOfDay.minusDays(daysBetween);
            List<Invoice> previousInvoices = this.invoiceRepo.findInvoicesWithItemsByDateRange(prevStart, prevEnd);

            List<DashboardCard> dashboardCards = Arrays.stream(METRIC_CARD.values())
                    .map(metricCard -> {
                        switch (metricCard) {
                            case TOTAL_ORDERS -> {
                                int currentCount = invoices.size();
                                int prevCount = previousInvoices.size();

                                String trend = calculateTrend(currentCount, prevCount);
                                String trendValue = calculateTrendPercentage(currentCount, prevCount);

                                return new DashboardCard(
                                        metricCard.getLabel(),
                                        String.valueOf(currentCount),
                                        "fas fa-shopping-bag",
                                        trend,
                                        trendValue
                                );
                            }
                            case CUSTOMERS -> {
                                long currentCustomers = invoices.stream()
                                        .map(Invoice::getCustomer)
                                        .distinct()
                                        .count();

                                long prevCustomers = previousInvoices.stream()
                                        .map(Invoice::getCustomer)
                                        .distinct()
                                        .count();

                                String trend = calculateTrend(currentCustomers, prevCustomers);
                                String trendValue = calculateTrendPercentage(currentCustomers, prevCustomers);

                                return new DashboardCard(
                                        metricCard.getLabel(),
                                        String.valueOf(currentCustomers),
                                        "fas fa-users",
                                        trend,
                                        trendValue
                                );
                            }
                            case REVENUE -> {
                                double currentRevenue = invoices.stream()
                                        .mapToDouble(Invoice::getInvoiceTotal)
                                        .sum();

                                double prevRevenue = previousInvoices.stream()
                                        .mapToDouble(Invoice::getInvoiceTotal)
                                        .sum();

                                String formattedCurrentRevenue = formatter.getFormattedPrice(currentRevenue);


                                String trend = calculateTrend(currentRevenue, prevRevenue);
                                String trendValue = calculateTrendPercentage(currentRevenue, prevRevenue);

                                return new DashboardCard(
                                        metricCard.getLabel(),
                                        formattedCurrentRevenue,
                                        "fas fa-dollar-sign",
                                        trend,
                                        trendValue
                                );
                            }
                            case SALE_REVENUE -> {
                                double currentSaleRevenue = invoices.stream()
                                        .flatMap(inv -> inv.getInvoiceItems().stream())
                                        .filter(item -> item.getCartItem().getProductPrice().isOnDiscount())
                                        .mapToDouble(item -> item.getCartItem().getProductPrice().getDiscountAmount() * item.getCartItem().getQuantity())
                                        .sum();

                                double prevSaleRevenue = previousInvoices.stream()
                                        .flatMap(inv -> inv.getInvoiceItems().stream())
                                        .filter(item -> item.getCartItem().getProductPrice().isOnDiscount())
                                        .mapToDouble(item -> item.getCartItem().getProductPrice().getDiscountAmount() * item.getCartItem().getQuantity())
                                        .sum();

                                String trend = calculateTrend(currentSaleRevenue, prevSaleRevenue);
                                String trendValue = calculateTrendPercentage(currentSaleRevenue, prevSaleRevenue);
                                String formattedCurrentRevenue = formatter.getFormattedPrice(currentSaleRevenue);

                                return new DashboardCard(
                                        metricCard.getLabel(),
                                        formattedCurrentRevenue,
                                        "fas fa-dollar-sign",
                                        trend,
                                        trendValue
                                );
                            }
                            default -> throw new IllegalStateException("Unexpected value: " + metricCard);
                        }
                    })
                    .toList();

            return ResponseEntity.ok(dashboardCards);

        } catch (Exception  e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }


    private String calculateTrend(double current, double previous) {
        if (previous == 0 && current > 0) return "up";
        if (previous == 0 && current == 0) return "flat";
        return current >= previous ? "up" : "down";
    }

    private String calculateTrendPercentage(double current, double previous) {
        if (previous == 0) {
            return current > 0 ? "+100%" : "0%";
        }
        double change = ((current - previous) / previous) * 100;
        return String.format("%+.2f%%", change);
    }

}

