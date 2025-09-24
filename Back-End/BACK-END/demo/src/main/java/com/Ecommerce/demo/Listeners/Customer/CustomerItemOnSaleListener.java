package com.Ecommerce.demo.Listeners.Customer;


import com.Ecommerce.demo.Events.Customer.CustomerItemOnSaleEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

@Component
public final class CustomerItemOnSaleListener {

    @EventListener
    public void publishItemOnSaleEmail(CustomerItemOnSaleEvent customerItemOnSaleEvent) {
        customerItemOnSaleEvent.sendEmail();
    }
}
