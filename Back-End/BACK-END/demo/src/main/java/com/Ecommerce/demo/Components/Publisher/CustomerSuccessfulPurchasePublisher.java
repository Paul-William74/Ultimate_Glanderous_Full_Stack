package com.Ecommerce.demo.Components.Publisher;

import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.Events.Customer.CustomerInvoiceEvent;
import com.Ecommerce.demo.Model.Invoice.Invoice;
import com.Ecommerce.demo.Model.User.Customer;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

@Component
public class CustomerSuccessfulPurchasePublisher extends Publisher {


    @Async
    public void publishInvoiceToCustomer(Customer customer,Invoice invoice, Formatter formatter) {
        applicationEventPublisher.publishEvent(new CustomerInvoiceEvent(this,customer,emailSender,invoice,formatter));
    }
}
