package com.Ecommerce.demo.Service.Invoice;

import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.Components.Publisher.CustomerSuccessfulPurchasePublisher;
import com.Ecommerce.demo.DTO.Admin.Dashboard.BestWorstSellingContainer;
import com.Ecommerce.demo.DTO.Admin.Dashboard.BestWorstSellingItemDTO;
import com.Ecommerce.demo.DTO.Invoice.InvoiceRequest;
import com.Ecommerce.demo.DTO.Product.Home.BestSeller;
import com.Ecommerce.demo.Exception.Address.AddressNotFoundException;
import com.Ecommerce.demo.Exception.Cart.CartNotFoundException;
import com.Ecommerce.demo.Model.Cart.CART_STATUS;
import com.Ecommerce.demo.Model.Cart.Cart;
import com.Ecommerce.demo.Model.Cart.CartItem;
import com.Ecommerce.demo.Model.Invoice.Invoice;
import com.Ecommerce.demo.Model.Product.Product;
import com.Ecommerce.demo.Model.Product.ProductImage;
import com.Ecommerce.demo.Model.Product.ProductPrice;
import com.Ecommerce.demo.Model.User.Address;
import com.Ecommerce.demo.Model.User.Customer;
import com.Ecommerce.demo.Repository.AddressRepo;
import com.Ecommerce.demo.Repository.Cart.CartItemRepo;
import com.Ecommerce.demo.Repository.Invoice.InvoiceItemRepo;
import com.Ecommerce.demo.Repository.Invoice.InvoiceRepo;
import com.Ecommerce.demo.Repository.Product.ProductImageRepo;
import com.Ecommerce.demo.Service.BaseService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

@Slf4j
@Service
@RequiredArgsConstructor
public class InvoiceService extends BaseService {

    private final CartItemRepo cartItemRepo;
    private final AddressRepo addressRepo;
    private final InvoiceRepo invoiceRepo;
    private final CustomerSuccessfulPurchasePublisher successfulPurchasePublisher;
    private final Formatter formatter;
    private final InvoiceItemRepo invoiceItemRepo;
    private final ProductImageRepo productImageRepo;


    public ResponseEntity<?> getOrderHistory(Long customerId) {

        Customer customer = findCustomer(customerId); //find the customer form their id
        List<Cart> previousOrders = cartRepo.findByCustomer(customer).stream().
                filter(cart -> cart.getCartStatus().equals(CART_STATUS.INACTIVE))
                .toList();

        return ResponseEntity.ok(STR."Theres: \{previousOrders.size()} items ");
    }

    @Transactional
    public ResponseEntity<?> createAndSendInvoice(Long customer_id, Long address_id, InvoiceRequest invoiceRequest) {
        log.info("Starting invoice creation for customer: {}, , address: {}", customer_id, address_id);

        try {
            // Validate user exists and is a customer
            Customer customer = findCustomer(customer_id);

            Cart cart = this.findCustomerCart(customer, CART_STATUS.ACTIVE)
                    .orElseThrow(() -> new CartNotFoundException(STR."Cart Does not Exist"));
            customer.setLoyaltyPoints(10);

            log.debug("Found customer: {}", customer.getId());

            Address address = addressRepo.findById(address_id)
                    .orElseThrow(() -> new AddressNotFoundException(STR."Address with Id: \{address_id} not found"));
            log.debug("Found address: {}", address.getId());


            // Force initialization of cart items while in transactional context
            cart.getCartItemList().size(); // This triggers the lazy loading

            cart.setCartStatus(CART_STATUS.INACTIVE);
            this.cartRepo.save(cart);

            log.debug("Configuring invoice...");
            Double totalInvoice = cart.getTotal() + invoiceRequest.getPackagingFee() + invoiceRequest.getShippingFee();

            // Create a copy of the cart items to avoid lazy loading issues
            List<CartItem> initializedCartItems = new LinkedList<>(cart.getCartItemList());

            Invoice invoice = new Invoice(address, customer, initializedCartItems,
                    cart.getTotal(), totalInvoice, cart);

            if(customer.isFirstTimeCustomer()) {
                customer.setFirstTimeCustomer(false);
                invoice.setInvoiceTotal(invoice.getInvoiceTotal() - (invoice.getInvoiceTotal() * 0.2));
            }

            this.userRepo.save(customer);
            invoice.setInvoiceNumber(getInvoiceNumber(invoice));

            // Save invoice
            log.debug("Saving invoice...");


            Invoice newInvoice = this.invoiceRepo.save(invoice);
            log.info("Invoice saved successfully: {}", newInvoice.getId());
            initializeLazyLoading(cart);
            // 6. Send confirmation email - pass the initialized items
            log.debug("Sending confirmation email...");
            this.successfulPurchasePublisher.publishInvoiceToCustomer(customer, newInvoice, formatter);
            log.info("Confirmation email sent for invoice: {}", newInvoice.getId());

            return new ResponseEntity<>("AWE!", HttpStatus.CREATED);

        } catch (Exception e) {
            log.error("Error creating invoice: {}", e.getMessage(), e);
            return new ResponseEntity<>("An error occurred while processing your request", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    public ResponseEntity<?> getOrders(long customerId) {
        Customer customer = findCustomer(customerId);
        List<Invoice> invoiceItems = this.invoiceRepo.findByCustomer(customer);

        ZoneId zoneId = ZoneId.of("Africa/Johannesburg");
        LocalDateTime now = LocalDateTime.now(zoneId);

        List<Order> orders = invoiceItems.stream()
                .map(invoice -> {
                    String status;
                    if (invoice.getCreatedAt() == null) {
                        status = "UNKNOWN"; // or "PENDING" as a fallback
                    } else {
                        status = invoice.getCreatedAt().isBefore(now.minusDays(30))
                                ? "COMPLETED"
                                : "PENDING";
                    }

                    List<OrderItem> items = invoice.getCart().getCartItemList().stream()
                            .map(ci -> {
                                ProductPrice pp = ci.getProductPrice();
                                if (pp == null) {
                                    throw new IllegalStateException("Cart item has no ProductPrice");
                                }

                                boolean onSale = pp.isOnDiscount();
                                double unitPrice = onSale ? pp.getDiscountAmount() : pp.getBasePrice();
                                double subtotalVal = unitPrice * ci.getQuantity();

                                String formattedUnitPrice = formatter.getFormattedPrice(unitPrice);
                                String formattedSubtotal = formatter.getFormattedPrice(subtotalVal);
                                String oldPriceFormatted = onSale ? formatter.getFormattedPrice(pp.getBasePrice()) : null;

                                String imgUrl = pp.getProduct().getProductImages().stream()
                                        .filter(productImage -> productImage.getMaterial().equals(pp.getMaterial()))
                                        .map(ProductImage::getImgUrl)
                                        .findFirst()
                                        .orElse(pp.getProduct().getName());

                                return new OrderItem(
                                        pp.getProduct().getName(),
                                        ci.getQuantity(),
                                        formattedUnitPrice,
                                        formattedSubtotal,
                                        pp.getMaterial() != null ? pp.getMaterial().getLabel() : null,
                                        imgUrl
                                );
                            })
                            .toList();

                    return new Order(
                            invoice.getInvoiceNumber(),
                            invoice.getCreatedAt() != null
                                    ? invoice.getCreatedAt().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"))
                                    : "N/A",
                            status,
                            formatter.getFormattedPrice(invoice.getInvoiceTotal()),
                            items
                    );
                })
                .toList();

        return ResponseEntity.ok(orders);

    }

    public ResponseEntity<?> getBestSellingItems(LocalDateTime startDate, int limit) {
        List<Object[]> results = invoiceItemRepo.findBestSellingProductPrices(startDate);

        List<BestSeller> bestSellers = results.stream()
                .limit(limit)
                .map(objects -> {
                    Object[] result = objects;
                    ProductPrice productPrice = (ProductPrice) result[0];
                    Long salesCount = (Long) result[1];
                    Integer reviewsCount = (Integer) result[2];


                    String formattedPrice = formatter.getFormattedPrice(productPrice.getBasePrice());
                    String discountFormattedPrice = productPrice.getDiscountAmount() > 0 ?
                            formatter.getFormattedPrice(productPrice.getDiscountAmount()) : null;

                    Product product = productPrice.getProduct();
                    List<String> images = productImageRepo.findAllByProductAndMaterial(product, productPrice.getMaterial())
                            .stream()
                            .map(ProductImage::getImgUrl)
                            .toList();

                    String badgeType = productPrice.isOnDiscount() ? "sale" : null;
                    return BestSeller.builder()
                            .id(productPrice.getId())
                            .title(productPrice.getProduct().getName())
                            .oldPrice(formattedPrice)
                            .price(discountFormattedPrice)
                            .imgSrc(!images.isEmpty() ? images.get(0) : product.getName())
                            .hoverImgSrc(images.size() > 1 ? images.get(1) : product.getName())
                            .badge("Best Seller")
                            .badgeType(badgeType)
                            .build();
                })
                .toList();

        return ResponseEntity.ok(bestSellers);
    }

    public List<BestWorstSellingItemDTO> getWorstSellingItems(LocalDateTime startDate, int limit) {
        List<Object[]> results = invoiceItemRepo.findWorstSellingProductPrices(startDate);

        return IntStream.range(0, Math.min(results.size(), limit))
                .mapToObj(index -> {
                    Object[] result = results.get(index);
                    ProductPrice productPrice = (ProductPrice) result[0];
                    Long salesCount = (Long) result[1];
                    Integer reviewsCount = (Integer) result[2];

                    return createBestWorstSellingDTO(productPrice, salesCount, reviewsCount, index + 1, false);
                })
                .collect(Collectors.toList());
    }

    public ResponseEntity<BestWorstSellingContainer> getTopAndBottomSellers(LocalDateTime startDate, int topLimit, int bottomLimit) {
        List<Object[]> allResults = invoiceItemRepo.findAllSellingProductPrices(startDate);

        // Get top sellers
        List<BestWorstSellingItemDTO> topSellers = IntStream.range(0, Math.min(allResults.size(), topLimit))
                .mapToObj(index -> {
                    Object[] result = allResults.get(index);
                    ProductPrice productPrice = (ProductPrice) result[0];
                    Long salesCount = (Long) result[1];
                    Integer reviewsCount = (Integer) result[2];

                    return createBestWorstSellingDTO(productPrice, salesCount, reviewsCount, index + 1, true);
                })
                .collect(Collectors.toList());

        // Get bottom sellers (from the end of the list)
        List<BestWorstSellingItemDTO> bottomSellers = IntStream.range(Math.max(0, allResults.size() - bottomLimit), allResults.size())
                .mapToObj(index -> {
                    Object[] result = allResults.get(index);
                    ProductPrice productPrice = (ProductPrice) result[0];
                    Long salesCount = (Long) result[1];
                    Integer reviewsCount = (Integer) result[2];
                    int rank = allResults.size() - index; // Reverse ranking for worst sellers

                    return createBestWorstSellingDTO(productPrice, salesCount, reviewsCount, rank, false);
                })
                .toList();


        return  ResponseEntity.ok(new  BestWorstSellingContainer(topSellers, bottomSellers));
    }

    private BestWorstSellingItemDTO createBestWorstSellingDTO(ProductPrice productPrice, Long salesCount,
                                                              Integer reviewsCount, int rank, boolean isBestSeller) {
        String formattedPrice = formatter.getFormattedPrice(productPrice.getBasePrice());
        String badge = isBestSeller && rank <= 3 ? STR."#\{rank}" : null;


        if (!isBestSeller)
            badge = "Low";

        String img = productImageRepo.findByProductAndMaterial(productPrice.getProduct(), productPrice.getMaterial())
                .stream()
                .map(ProductImage::getImgUrl)
                .findFirst()
                .orElse(null);

        return new BestWorstSellingItemDTO(
                productPrice,
                salesCount,
                formattedPrice,
                reviewsCount != null ? reviewsCount.intValue() : 0,
                badge,
                img
        );
    }
    private void initializeLazyLoading(Cart cart){
        // Also initialize all nested lazy-loaded associations
        for (CartItem cartItem : cart.getCartItemList()) {
            // Initialize ProductPrice
            if (cartItem.getProductPrice() != null) {
                // Initialize Product
                Product product = cartItem.getProductPrice().getProduct();
                if (product != null) {
                    // Initialize product images
                    product.getProductImages().size();
                    // Initialize any other lazy-loaded associations in Product
                }
            }
        }
    }

    private String generateInvoiceNumberWithHash(ZonedDateTime zonedNow) {
        // Date part (YYYYMMDD)
        String datePart = zonedNow.format(DateTimeFormatter.ofPattern("yyyyMMdd"));

        // Short hash (6 chars from UUID)
        String hashPart = UUID.randomUUID()
                .toString()
                .replace("-", "")
                .substring(0, 6)
                .toUpperCase();

        return STR."INV-\{datePart}-\{hashPart}";
    }


    private String getInvoiceNumber(Invoice invoice) {
        // Generate invoice number
        ZoneId zoneId = ZoneId.of("Africa/Johannesburg");
        ZonedDateTime zonedNow = ZonedDateTime.now(zoneId);
        LocalDateTime startOfDay = zonedNow.toLocalDate().atStartOfDay(zoneId).toLocalDateTime();
        LocalDateTime endOfDay = startOfDay.plusDays(1);

        String invoiceNumber = this.generateInvoiceNumberWithHash(zonedNow);
        int invoiceActualNumber = this.invoiceRepo.countInvoicesForToday(startOfDay, endOfDay);

        invoice.setInvoiceNumber(String.valueOf(++invoiceActualNumber)); //set the invoice number
        invoice.setInvoiceNumberFormat(invoiceNumber);//set the invoice format

        return STR."\{invoiceNumber}---\{invoiceActualNumber}";
    }


    private record OrderItem(String name, int quantity, String formattedPrice, String formattedSubtotal,String material, String imgUrl) {}
    private record Order(String OrderId, String date, String status, String invoiceTotal, List<OrderItem> orderItems) {}
}
