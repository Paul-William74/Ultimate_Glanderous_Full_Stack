package com.Ecommerce.demo.Service.User.Admin.Orders;


import com.Ecommerce.demo.DTO.Admin.Orders.Order;
import com.Ecommerce.demo.DTO.Admin.Orders.TopPerforming;
import com.Ecommerce.demo.Mapper.Admin.OrderMapper;
import com.Ecommerce.demo.Mapper.Admin.TopPerformingMapper;
import com.Ecommerce.demo.Model.Invoice.Invoice;
import com.Ecommerce.demo.Model.Product.MATERIAL;
import com.Ecommerce.demo.Model.Product.ProductPrice;
import com.Ecommerce.demo.Repository.Invoice.InvoiceRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class OrdersService {

    private final InvoiceRepo invoiceRepo;
    private final OrderMapper orderMapper;
    private final TopPerformingMapper topPerformingMapper;

    public ResponseEntity<?> getCustomerAllOrders() {

        LocalDateTime threeMonths = LocalDateTime.now().minusMonths(3);
        List<Invoice> invoices = this.invoiceRepo.findInvoicesWithItemsByDateRange(threeMonths, LocalDateTime.now());
        List<Order> orders = this.orderMapper.mapOrders(invoices);
        return ResponseEntity.ok(orders);
    }


    public ResponseEntity<?> getTop3BestPerforming(Double profitMargin, Double popularityMargin) {

        if(profitMargin == null)
            profitMargin = 0.5;
        else
            profitMargin = profitMargin/100;

        if(popularityMargin == null)
            popularityMargin = 0.5;
        else
            popularityMargin = popularityMargin/100;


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

            double score = (normalizedQuantity * popularityMargin) + (normalizedRevenue * profitMargin);
            productScores.put(productPrice, score);
        }

        List<ProductPrice> top3ProductPrices = productScores.entrySet().stream()
                .sorted((e1, e2) -> Double.compare(e2.getValue(), e1.getValue()))
                .limit(8)
                .map(Map.Entry::getKey)
                .toList();

        List<TopPerforming> top3Products = topPerformingMapper.mapTopPerformingProducts(
                top3ProductPrices,
                productPriceSales,
                productPriceRevenue
        );

        return ResponseEntity.ok(top3Products);
    }



    //needs caching
    public ResponseEntity<List<String>> getOrderedMaterials() {

        List<String> materialsBought = invoiceRepo.findAll().stream()
                .flatMap( invoice -> invoice.getInvoiceItems().stream())
                .map(invoiceItem -> invoiceItem.getCartItem().getProductPrice().getMaterial())
                .distinct()
                .map(MATERIAL::getLabel)
                .toList();

        return ResponseEntity.ok(materialsBought);
    }

}
