package com.Ecommerce.demo.Events.Customer;

import com.Ecommerce.demo.Components.EmailSender;
import com.Ecommerce.demo.Events.EmailSendingService;
import com.Ecommerce.demo.Model.Cart.CartItem;
import com.Ecommerce.demo.Model.User.Customer;
import com.Ecommerce.demo.Model.WorkEmail.WorkEmail;
import com.Ecommerce.demo.Util.Email.EmailContent.SaleNotifier;
import org.springframework.context.ApplicationEvent;

import java.util.List;

public final class CustomerItemOnSaleEvent extends ApplicationEvent implements EmailSendingService {

    private final String emailContent;
    private final String email;
    private final EmailSender emailSender;

    public CustomerItemOnSaleEvent(Object source, EmailSender emailSender, Customer customer, List<CartItem> cartItemList) {
        super(source);
        this.emailContent = SaleNotifier.buildCartSaleNotificationEmail(customer.getFirstName(), cartItemList);
        this.email = customer.getEmail();
        this.emailSender = emailSender;
    }

    @Override
    public void sendEmail() {
        WorkEmail workEmail =  new WorkEmail("glanderousjewel@gmail.com", "kwaf zhzj glcz awbd");

        try {
            emailSender.sendEmail(workEmail, email, "Cart-Items on Special 🛒🛒", emailContent);
        }catch (Exception e) {

        }
    }
}
