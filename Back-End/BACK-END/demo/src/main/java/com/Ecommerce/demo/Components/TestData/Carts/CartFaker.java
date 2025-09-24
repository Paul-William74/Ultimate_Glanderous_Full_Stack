package com.Ecommerce.demo.Components.TestData.Carts;

import com.Ecommerce.demo.Components.TestData.Customers.CustomerFaker;
import com.Ecommerce.demo.Model.Cart.CART_STATUS;
import com.Ecommerce.demo.Model.Cart.Cart;
import com.Ecommerce.demo.Model.Cart.CartItem;
import com.Ecommerce.demo.Model.Product.ProductPrice;
import com.Ecommerce.demo.Model.User.Customer;
import com.Ecommerce.demo.Repository.Product.ProductPriceRepo;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class CartFaker {

    private final ProductPriceRepo productPriceRepo;
    private final Random random = new Random();

    @Transactional
    public Cart createCartForCustomer(Customer customer, LocalDateTime creationDate, CustomerFaker.CustomerType customerType) {
        List<ProductPrice> allProducts = productPriceRepo.findAll();

        // Filter to only active products with matching images
        allProducts = allProducts.stream()
                .filter(ProductPrice::isActive)
                .filter(pp -> pp.getProduct().isActive())
                .filter(productPrice -> productPrice.getProduct().getProductImages().stream()
                        .anyMatch(productImage -> productImage.getMaterial().equals(productPrice.getMaterial())))
                .collect(Collectors.toList());

        if (allProducts.isEmpty()) return null;

        Cart cart = new Cart();
        cart.setCustomer(customer);
        cart.setCartStatus(CART_STATUS.ACTIVE);
        cart.setCreatedAt(creationDate);

        // Categorize products by realistic jewelry price ranges based on your PDF data
        Map<String, List<ProductPrice>> priceCategories = categorizeJewelryProductsByPrice(allProducts);

        // Determine cart composition based on customer type
        int itemCount = determineCartSize(customerType, creationDate);
        double total = 0.0;
        Set<Long> usedProducts = new HashSet<>();

        for (int i = 0; i < itemCount; i++) {
            String category = selectProductCategoryForCustomerType(customerType, i, creationDate);
            List<ProductPrice> categoryProducts = priceCategories.get(category);

            if (categoryProducts == null || categoryProducts.isEmpty()) {
                categoryProducts = allProducts; // Fallback
            }

            ProductPrice productPrice = getAppropriateProduct(categoryProducts, usedProducts, customerType);
            if (productPrice == null) continue;

            usedProducts.add(productPrice.getId());

            int quantity = determineQuantityForCustomerType(productPrice, customerType);
            double itemPrice = productPrice.isOnDiscount() ?
                    productPrice.getDiscountAmount() : productPrice.getBasePrice();
            double subTotal = quantity * itemPrice;

            CartItem item = new CartItem(quantity, productPrice, subTotal, cart);
            cart.getCartItemList().add(item);
            total += subTotal;
        }

        // Ensure minimum cart value for high-end customers
        if (customerType == CustomerFaker.CustomerType.HIGH_END && total < 50000) {
            total = addLuxuryItemToCart(cart, priceCategories.get("luxury"), total, usedProducts);
        }

        // Ensure cart has at least one item
        if (cart.getCartItemList().isEmpty()) {
            ProductPrice productPrice = getFallbackProduct(allProducts, customerType);
            int quantity = 1;
            double itemPrice = productPrice.isOnDiscount() ?
                    productPrice.getDiscountAmount() : productPrice.getBasePrice();
            double subTotal = quantity * itemPrice;

            CartItem item = new CartItem(quantity, productPrice, subTotal, cart);
            cart.getCartItemList().add(item);
            total += subTotal;
        }

        cart.setTotal(total);
        return cart;
    }

    private Map<String, List<ProductPrice>> categorizeJewelryProductsByPrice(List<ProductPrice> products) {
        Map<String, List<ProductPrice>> categories = new HashMap<>();

        // Initialize categories based on your PDF price ranges
        categories.put("ultra_luxury", new ArrayList<>());  // R100,000+
        categories.put("luxury", new ArrayList<>());        // R50,000 - R100,000
        categories.put("premium", new ArrayList<>());       // R10,000 - R50,000
        categories.put("mid_range", new ArrayList<>());     // R1,000 - R10,000
        categories.put("accessible", new ArrayList<>());    // R100 - R1,000
        categories.put("budget", new ArrayList<>());        // < R100

        for (ProductPrice product : products) {
            double price = product.isOnDiscount() ? product.getDiscountAmount() : product.getBasePrice();

            if (price >= 100000) {
                categories.get("ultra_luxury").add(product);
            } else if (price >= 50000) {
                categories.get("luxury").add(product);
            } else if (price >= 10000) {
                categories.get("premium").add(product);
            } else if (price >= 1000) {
                categories.get("mid_range").add(product);
            } else if (price >= 100) {
                categories.get("accessible").add(product);
            } else {
                categories.get("budget").add(product);
            }
        }

        return categories;
    }

    private int determineCartSize(CustomerFaker.CustomerType customerType, LocalDateTime date) {
        // Base size based on customer type
        int baseSize;
        switch (customerType) {
            case HIGH_END:
                baseSize = random.nextInt(2) + 1; // 1-2 items (quality over quantity)
                break;
            case PREMIUM:
                baseSize = random.nextInt(3) + 1; // 1-3 items
                break;
            case MID_RANGE:
                baseSize = random.nextInt(4) + 1; // 1-4 items
                break;
            case VOLUME:
                baseSize = random.nextInt(6) + 2; // 2-7 items (quantity drivers)
                break;
            default:
                baseSize = random.nextInt(3) + 1;
        }

        // Seasonal adjustments
        int month = date.getMonthValue();
        if (month == 12) { // December - holiday shopping
            baseSize = Math.min(baseSize + 1, 7); // Add one item, max 7
        } else if (month == 2) { // February - Valentine's
            baseSize = Math.min(baseSize + (customerType == CustomerFaker.CustomerType.VOLUME ? 2 : 1), 7);
        }

        return Math.min(baseSize, 7); // Maximum 7 items as requested
    }

    private String selectProductCategoryForCustomerType(CustomerFaker.CustomerType customerType, int itemIndex, LocalDateTime date) {
        // First item sets the tone for the cart
        if (itemIndex == 0) {
            switch (customerType) {
                case HIGH_END:
                    return random.nextDouble() < 0.8 ? "luxury" : "ultra_luxury";
                case PREMIUM:
                    return random.nextDouble() < 0.7 ? "premium" : "luxury";
                case MID_RANGE:
                    return random.nextDouble() < 0.6 ? "mid_range" : "premium";
                case VOLUME:
                    return random.nextDouble() < 0.7 ? "accessible" : "mid_range";
                default:
                    return "mid_range";
            }
        }

        // Subsequent items can vary based on customer type and season
        double rand = random.nextDouble();

        switch (customerType) {
            case HIGH_END:
                if (rand < 0.6) return "luxury";
                if (rand < 0.9) return "premium";
                return "mid_range";

            case PREMIUM:
                if (rand < 0.5) return "premium";
                if (rand < 0.8) return "mid_range";
                return "luxury";

            case MID_RANGE:
                if (rand < 0.6) return "mid_range";
                if (rand < 0.9) return "accessible";
                return "premium";

            case VOLUME:
                if (rand < 0.7) return "accessible";
                if (rand < 0.9) return "budget";
                return "mid_range";

            default:
                return "mid_range";
        }
    }

    private ProductPrice getAppropriateProduct(List<ProductPrice> products, Set<Long> usedProducts, CustomerFaker.CustomerType customerType) {
        if (products.isEmpty()) return null;

        // Filter out used products
        List<ProductPrice> available = products.stream()
                .filter(p -> !usedProducts.contains(p.getId()))
                .collect(Collectors.toList());

        if (available.isEmpty()) return null;

        // High-end customers prefer certain jewelry types
        if (customerType == CustomerFaker.CustomerType.HIGH_END) {
            // Prefer rings and necklaces for high-end purchases
            List<ProductPrice> preferred = available.stream()
                    .filter(p -> p.getProduct().getJeweleryType().toString().matches("RING|NECKLACE"))
                    .collect(Collectors.toList());
            if (!preferred.isEmpty()) {
                return preferred.get(random.nextInt(preferred.size()));
            }
        }

        // Volume buyers might prefer bracelets and earrings
        if (customerType == CustomerFaker.CustomerType.VOLUME) {
            List<ProductPrice> preferred = available.stream()
                    .filter(p -> p.getProduct().getJeweleryType().toString().matches("BRACELET|EARRINGS"))
                    .collect(Collectors.toList());
            if (!preferred.isEmpty()) {
                return preferred.get(random.nextInt(preferred.size()));
            }
        }

        return available.get(random.nextInt(available.size()));
    }

    private int determineQuantityForCustomerType(ProductPrice productPrice, CustomerFaker.CustomerType customerType) {
        double price = productPrice.isOnDiscount() ? productPrice.getDiscountAmount() : productPrice.getBasePrice();

        switch (customerType) {
            case HIGH_END:
                // Luxury items: almost always 1, except for very expensive items where it's always 1
                return price > 50000 ? 1 : (random.nextDouble() < 0.95 ? 1 : 2);

            case PREMIUM:
                if (price > 10000) return 1;
                return random.nextDouble() < 0.8 ? 1 : 2;

            case MID_RANGE:
                if (price > 5000) return 1;
                return random.nextInt(2) + 1;

            case VOLUME:
                if (price > 1000) return 1;
                if (price > 100) return random.nextInt(3) + 1;
                return random.nextInt(5) + 1; // Higher quantities for cheaper items

            default:
                return 1;
        }
    }

    private double addLuxuryItemToCart(Cart cart, List<ProductPrice> luxuryProducts, double currentTotal, Set<Long> usedProducts) {
        if (luxuryProducts == null || luxuryProducts.isEmpty()) return currentTotal;

        List<ProductPrice> available = luxuryProducts.stream()
                .filter(p -> !usedProducts.contains(p.getId()))
                .collect(Collectors.toList());

        if (available.isEmpty()) return currentTotal;

        ProductPrice luxuryItem = available.get(random.nextInt(available.size()));
        double itemPrice = luxuryItem.isOnDiscount() ?
                luxuryItem.getDiscountAmount() : luxuryItem.getBasePrice();

        CartItem item = new CartItem(1, luxuryItem, itemPrice, cart);
        cart.getCartItemList().add(item);

        return currentTotal + itemPrice;
    }

    private ProductPrice getFallbackProduct(List<ProductPrice> allProducts, CustomerFaker.CustomerType customerType) {
        // Return an appropriate product based on customer type
        if (customerType == CustomerFaker.CustomerType.HIGH_END) {
            // Try to find a luxury item
            List<ProductPrice> luxury = allProducts.stream()
                    .filter(p -> p.getBasePrice() >= 50000)
                    .collect(Collectors.toList());
            if (!luxury.isEmpty()) return luxury.get(random.nextInt(luxury.size()));
        }

        // Default to a mid-range product
        List<ProductPrice> midRange = allProducts.stream()
                .filter(p -> p.getBasePrice() >= 1000 && p.getBasePrice() < 10000)
                .collect(Collectors.toList());

        return midRange.isEmpty() ? allProducts.get(random.nextInt(allProducts.size())) :
                midRange.get(random.nextInt(midRange.size()));
    }
}