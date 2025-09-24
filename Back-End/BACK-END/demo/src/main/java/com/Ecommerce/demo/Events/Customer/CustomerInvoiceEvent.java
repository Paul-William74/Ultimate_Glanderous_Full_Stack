package com.Ecommerce.demo.Events.Customer;

import com.Ecommerce.demo.Components.EmailSender;
import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.Events.EmailSendingService;
import com.Ecommerce.demo.Model.Invoice.Invoice;
import com.Ecommerce.demo.Model.User.Address;
import com.Ecommerce.demo.Model.User.Customer;
import com.Ecommerce.demo.Model.WorkEmail.WorkEmail;
import com.Ecommerce.demo.Util.Email.EmailContent.InvoiceGenerator;
import org.springframework.context.ApplicationEvent;

public final class CustomerInvoiceEvent extends ApplicationEvent implements EmailSendingService {

    private final String email;
    public final EmailSender emailSender;
    private final String emailContent;


    public CustomerInvoiceEvent(Object source, Customer customer, EmailSender emailSender, Invoice invoice, Formatter formatter) {
        super(source);
        Address address=invoice.getAddress();
        this.email= customer.getEmail();
        this.emailSender=emailSender;
        this.emailContent= InvoiceGenerator.generateInvoice(invoice,false,customer,address,formatter);
    }


    @Override
    public void sendEmail() {
        WorkEmail workEmail =  new WorkEmail("glanderousjewel@gmail.com", "kwaf zhzj glcz awbd");
        try {
            emailSender.sendEmail(workEmail, email, "Thank you for your purchase😊😊", emailContent);
        }catch (Exception e) {
            e.printStackTrace();
        }
    }
}
