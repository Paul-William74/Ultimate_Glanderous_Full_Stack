package com.Ecommerce.demo.Service.User.Admin;

import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.Components.Publisher.CustomerItemOnSalePublisher;
import com.Ecommerce.demo.DTO.Admin.SaleItems.SaleManagementProduct;
import com.Ecommerce.demo.DTO.Admin.SaleItems.SalesManagementProductsPage;
import com.Ecommerce.demo.Model.Cart.CART_STATUS;
import com.Ecommerce.demo.Model.Cart.CartItem;
import com.Ecommerce.demo.Model.Product.ProductImage;
import com.Ecommerce.demo.Model.Product.ProductPrice;
import com.Ecommerce.demo.Model.User.Customer;
import com.Ecommerce.demo.Model.Wishlist.Wishlist;
import com.Ecommerce.demo.Repository.Cart.CartItemRepo;
import com.Ecommerce.demo.Repository.Product.ProductPriceRepo;
import com.Ecommerce.demo.Service.BaseService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminService extends BaseService {

    private final ProductPriceRepo productPriceRepo;
    private final CustomerItemOnSalePublisher customerItemOnSalePublisher;
    private final CartItemRepo cartItemRepo;
    private final Formatter formatter;

    @Transactional
    public ResponseEntity<?> placeProductPriceOnSale(List<Long> productPriceIds, Double percentOff) {
        if (percentOff <= 0 || percentOff > 51) {
            throw new IllegalArgumentException("Percent off must be between 0 and 100");
        }

        System.err.println(STR."percent \{percentOff}");
        List<ProductPrice> productPrices = this.productPriceRepo.findAllById(productPriceIds);

        if (productPrices.size() != productPriceIds.size()) {
            return ResponseEntity.badRequest().body("Not all IDs were mapped to their Product Prices");
        }

        // Get all the items that aren't already on sale
        List<ProductPrice> prices = productPrices.stream()
                .filter(productPrice -> !productPrice.isOnDiscount())
                .collect(Collectors.toList());

        if (prices.isEmpty()) {
            return ResponseEntity.badRequest().body("All selected products are already on sale");
        }

        // Apply discount
        prices.forEach(productPrice -> productPrice.setDiscountInformation(percentOff));
        this.productPriceRepo.saveAll(prices);

        // Collect cart items grouped by customer
        Map<Customer, List<CartItem>> customerCartMap = getCustomersWithItemsOnSale(prices);

        // Collect wishlist items grouped by customer
        Map<Customer, List<Wishlist>> customerWishlistMap = getCustomersWithItemsOnWishlist(prices);

        // Publish notifications
        customerItemOnSalePublisher.publishCustomerItemsOnSale(customerCartMap);
        customerItemOnSalePublisher.publishCustomerWishlistsOnSale(customerWishlistMap);

        // Get customer information for response
        List<CustomerInformation> customerInformationList = getCustomersNotifiedCartItems(customerCartMap);
        List<CustomerInformation> customerInformationWishlist = getCustomersNotifiedWishlist(customerWishlistMap);


        return ResponseEntity.ok(new CustomerInformationItems(customerInformationList, customerInformationWishlist));
    }

    public ResponseEntity<?> getAllItems(int page, int limit) {
        if (page < 0 || limit <= 0) {
            return ResponseEntity.badRequest().body("Page must be >= 0 and limit must be > 0");
        }

        Pageable pageable = PageRequest.of(page, limit);
        Page<ProductPrice> productPricePage = productPriceRepo.findAll(pageable);

        List<SaleManagementProduct> saleItems = productPricePage.stream()
                .filter(ProductPrice::isActive)
                .map(pp -> {
                    String image = pp.getProduct().getProductImages().isEmpty()
                            ? pp.getProduct().getName()
                            : pp.getProduct().getProductImages().stream()
                            .filter(productImage -> productImage.getMaterial().equals(pp.getMaterial()))
                            .findFirst()
                            .map(ProductImage::getImgUrl)
                            .orElse(pp.getProduct().getName());

                    Double salePrice = pp.isOnDiscount() ? pp.getDiscountAmount() : 0.0;

                    int wishlistCount = pp.getWishlistEntries().size();
                    int cartCount = cartItemRepo.countByProductPriceAndCart_CartStatus(pp, CART_STATUS.ACTIVE);
                    int score = wishlistCount + cartCount;

                    return new SaleManagementProduct(
                            pp.getId(),
                            STR."\{pp.getProduct().getName()} \{pp.getMaterial().getLabel()}",
                            pp.getProduct().getJeweleryType().getType(),
                            formatter.getFormattedPrice(pp.getBasePrice()),
                            image,
                            pp.isOnDiscount(),
                            formatter.getFormattedPrice(salePrice),
                            pp.isOnDiscount() ? pp.getDiscountPercentage().intValue()  : 0,
                            wishlistCount,
                            cartCount,
                            score,
                            pp.getProduct().getId()
                    );
                })
                .sorted(Comparator.comparing(SaleManagementProduct::isOnSale).reversed()
                        .thenComparing(Comparator.comparingInt(SaleManagementProduct::getScore).reversed())
                        .thenComparing(SaleManagementProduct::getProductId))
                .collect(Collectors.toList());

        SalesManagementProductsPage response = new SalesManagementProductsPage(
                productPricePage.getTotalElements(),
                page,
                limit
        );
        response.setProducts(saleItems);

        return ResponseEntity.ok(response);
    }

    @Transactional
    public ResponseEntity<?> removeProductPricesOnSale(List<Long> productPriceIds) {
        List<ProductPrice> prices = this.productPriceRepo.findByIdInAndOnDiscountTrue(productPriceIds);

        if (prices.isEmpty()) {
            return ResponseEntity.badRequest().body("No products with active discounts found for the provided IDs");
        }

        prices.forEach(ProductPrice::removeDiscountOffer);
        this.productPriceRepo.saveAll(prices);

        return ResponseEntity.ok(Map.of(
                "message", "Discounts removed successfully",
                "removedCount", prices.size()
        ));
    }

    private Map<Customer, List<CartItem>> getCustomersWithItemsOnSale(List<ProductPrice> productPrices) {
        return productPrices.stream()
                .flatMap(productPrice -> cartItemRepo
                        .findByProductPriceAndCart_CartStatus(productPrice, CART_STATUS.ACTIVE)
                        .stream())
                .collect(Collectors.groupingBy(cartItem -> cartItem.getCart().getCustomer()));
    }

    private Map<Customer, List<Wishlist>> getCustomersWithItemsOnWishlist(List<ProductPrice> prices) {
        return prices.stream()
                .flatMap(productPrice -> productPrice.getWishlistEntries().stream())
                .collect(Collectors.groupingBy(Wishlist::getCustomer));
    }


    private List<CustomerInformation> getCustomersNotifiedCartItems(Map<Customer, List<CartItem>> customerCartMap) {
        Set<CustomerInformation> customerInfoSet = new HashSet<>();

        // Process cart items
        customerCartMap.forEach((customer, cartItems) -> {
            cartItems.forEach(cartItem -> {
                String productName = cartItem.getProductPrice().getProduct().getName() + " " +
                        cartItem.getProductPrice().getMaterial().getLabel();
                String productImage = getProductImage(cartItem.getProductPrice());
                String fullName = STR."\{customer.getFirstName()}  \{customer.getLastName()}";

                customerInfoSet.add(new CustomerInformation(
                        fullName,
                        customer.getEmail(),
                        productName,
                        productImage
                ));
            });
        });


        return new ArrayList<>(customerInfoSet);
    }

    private List<CustomerInformation> getCustomersNotifiedWishlist(Map<Customer, List<Wishlist>> customerWishlistMap) {

        Set<CustomerInformation> customerInformationSet = new HashSet<>();
        // Process wishlist items
        customerWishlistMap.forEach((customer, wishlistItems) -> {
            wishlistItems.forEach(wishlist -> {
                String productName = wishlist.getProductPrice().getProduct().getName() + " " +
                        wishlist.getProductPrice().getMaterial().getLabel();
                String productImage = getProductImage(wishlist.getProductPrice());
                String fullName = STR."\{customer.getFirstName()}  \{customer.getLastName()}";
                customerInformationSet.add(new CustomerInformation(
                        fullName,
                        customer.getEmail(),
                        productName,
                        productImage
                ));
            });
        });

        return new LinkedList<>(customerInformationSet);
    }


    private String getProductImage(ProductPrice productPrice) {
        return productPrice.getProduct().getProductImages().stream()
                .filter(productImage -> productImage.getMaterial().equals(productPrice.getMaterial()))
                .findFirst()
                .map(ProductImage::getImgUrl)
                .orElse(productPrice.getProduct().getName());
    }

    public record CustomerInformation(String name, String email, String productName, String productImage) {}

    public record CustomerInformationItems(List<CustomerInformation> cartInfo, List<CustomerInformation> wishlistInfo) {}

}