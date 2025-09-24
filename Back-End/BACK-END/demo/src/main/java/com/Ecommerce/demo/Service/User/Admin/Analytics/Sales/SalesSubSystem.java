package com.Ecommerce.demo.Service.User.Admin.Analytics.Sales;

import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.DTO.Admin.Analytics.ItemsOnSale.TopItemOnSale;
import com.Ecommerce.demo.Model.Invoice.Invoice;
import com.Ecommerce.demo.Model.Product.ProductImage;
import com.Ecommerce.demo.Model.Product.ProductPrice;
import com.Ecommerce.demo.Repository.Invoice.InvoiceRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;

import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Component
@RequiredArgsConstructor
public final class SalesSubSystem {

    private final InvoiceRepo invoiceRepo;
    private final Formatter formatter;

    private static final double WEIGHT_QUANTITY = 0.5; // 50%
    private static final double WEIGHT_REVENUE = 0.5;  // 50%

    // Aggregation helper class
    private static class SaleStats {
        ProductPrice productPrice;
        int quantity;
        double revenue;
        double score;

        SaleStats(ProductPrice productPrice) {
            this.productPrice = productPrice;
        }

        void addSale(int quantity, double revenue) {
            this.quantity += quantity;
            this.revenue += revenue;
        }
    }

    // Build universal map of all sale items
    private Map<Long, SaleStats> buildUniversalMap() {
        Map<Long, SaleStats> saleStatsMap = new HashMap<>();

        for (Invoice invoice : invoiceRepo.findAll()) {
            invoice.getInvoiceItems().forEach(item -> {
                // Only consider items with a discount
                if (!item.isOnSale()) return;

                long id = item.getCartItem().getProductPrice().getId();
                int quantity = item.getCartItem().getQuantity();    // quantity sold in this invoice
                double revenue = item.getCartItem().getSubTotal();

                // Add to map if not present
                saleStatsMap.putIfAbsent(id, new SaleStats(item.getCartItem().getProductPrice()));
                saleStatsMap.get(id).addSale(quantity, revenue);
            });
        }

        return saleStatsMap;
    }


    public ResponseEntity<?> getCurrentTopSalesProducts() {
        Map<Long, SaleStats> universalMap = buildUniversalMap();

        // Compute score for each product
        int maxQuantity = universalMap.values().stream().mapToInt(s -> s.quantity).max().orElse(1);
        double maxRevenue = universalMap.values().stream().mapToDouble(s -> s.revenue).max().orElse(1.0);

        universalMap.values().forEach(s -> {
            double normalizedQuantity = (double) s.quantity / maxQuantity;
            double normalizedRevenue = s.revenue / maxRevenue;
            s.score = (normalizedQuantity * WEIGHT_QUANTITY) + (normalizedRevenue * WEIGHT_REVENUE);
        });

        // Top 6 products
        List<SaleStats> topStats = universalMap.values().stream()
                .sorted((a, b) -> Double.compare(b.score, a.score))
                .limit(5)
                .toList();

        List<Long> topIds = topStats.stream().map(s -> s.productPrice.getId()).toList();

        // Map to DTO
        List<TopItemOnSale> topItemOnSales = topStats.stream()
                .map(s -> mapToDTO(s.productPrice, s.quantity))
                .toList();

        // Attach worst-selling for reference (mutually exclusive)
        List<TopItemOnSale> worstItemOnSales = universalMap.values().stream()
                .filter(s -> !topIds.contains(s.productPrice.getId()))
                .sorted(Comparator.comparingDouble(a -> a.score))
                .limit(5)
                .map(s -> mapToDTO(s.productPrice, s.quantity))
                .toList();

        // You can return both lists in a single response if needed:
        Map<String, List<TopItemOnSale>> response = new HashMap<>();
        response.put("topSelling", topItemOnSales);
        response.put("worstSelling", worstItemOnSales);

        return ResponseEntity.ok(response);
    }

    private TopItemOnSale mapToDTO(ProductPrice pp, Integer quantitySold) {
        return new TopItemOnSale(
                pp.getId(),
                pp.getProduct().getName(),
                formatter.getFormattedPrice(pp.getBasePrice()),
                formatter.getFormattedPrice(pp.getDiscountAmount()),
                pp.getDiscountPercentage() + "%",
                pp.getMaterial().getLabel(),
                quantitySold,
                pp.getProduct().getProductImages().stream()
                        .filter(img -> img.getMaterial().equals(pp.getMaterial()))
                        .map(ProductImage::getImgUrl)
                        .findFirst()
                        .orElse(pp.getProduct().getName())
        );
    }
}
