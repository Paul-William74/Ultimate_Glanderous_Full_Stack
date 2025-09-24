package com.Ecommerce.demo.Listeners.Customer;
import com.Ecommerce.demo.Events.Customer.CustomerInvoiceEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;


@Component
public final class CustomerInvoiceListener {

    @EventListener
    public void sendInvoiceEmail(CustomerInvoiceEvent customerInvoiceEvent){
        customerInvoiceEvent.sendEmail();
    }
}
