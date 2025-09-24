package com.Ecommerce.demo.Components.Publisher;

import com.Ecommerce.demo.Events.Customer.CustomerItemOnSaleEvent;
import com.Ecommerce.demo.Model.Cart.CartItem;
import com.Ecommerce.demo.Model.User.Customer;
import com.Ecommerce.demo.Model.Wishlist.Wishlist;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicInteger;

@Component
@RequiredArgsConstructor
public class CustomerItemOnSalePublisher extends Publisher {

    private static final Logger logger = LoggerFactory.getLogger(CustomerItemOnSalePublisher.class);
    private static final int BATCH_SIZE = 100;

    @Async
    public void publishCustomerItemsOnSale(Map<Customer, List<CartItem>> customerListMap) {
        if (customerListMap == null || customerListMap.isEmpty()) {
            logger.warn("Attempted to publish customer items on sale with null or empty customer map");
            return;
        }

        logger.info("Starting to publish items on sale for {} customers", customerListMap.size());

        AtomicInteger counter = new AtomicInteger(0);
        long startTime = System.currentTimeMillis();

        customerListMap.forEach((customer, cartItemList) -> {
            try {
                applicationEventPublisher.publishEvent(
                        new CustomerItemOnSaleEvent(this, emailSender, customer, cartItemList)
                );

                int currentCount = counter.incrementAndGet();
                if (currentCount % BATCH_SIZE == 0) {
                    logger.info("Processed batch of {} customers (total: {})", BATCH_SIZE, currentCount);
                }
            } catch (Exception e) {
                logger.error("Failed to publish event for customer {}: {}",
                        customer.getId(), e.getMessage(), e);
            }
        });

        int totalProcessed = counter.get();
        long duration = System.currentTimeMillis() - startTime;

        logger.info("Completed publishing for {} customers in {} ms ({} customers/sec)",
                totalProcessed,
                duration,
                duration > 0 ? (totalProcessed * 1000 / duration) : "N/A");

        if (totalProcessed % BATCH_SIZE != 0) {
            logger.info("Final partial batch contained {} customers", totalProcessed % BATCH_SIZE);
        }
    }

    @Async
    public void publishCustomerWishlistsOnSale(Map<Customer, List<Wishlist>> cartCustomerListMap) {

    }
}