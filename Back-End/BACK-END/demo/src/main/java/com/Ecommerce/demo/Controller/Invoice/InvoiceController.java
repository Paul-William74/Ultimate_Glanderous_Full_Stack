package com.Ecommerce.demo.Controller.Invoice;

import com.Ecommerce.demo.DTO.Invoice.InvoiceRequest;
import com.Ecommerce.demo.Service.Invoice.InvoiceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequiredArgsConstructor
@RequestMapping("/invoices")
public class InvoiceController {

    private final InvoiceService invoiceService;


    @PostMapping("/create-invoice")
    public ResponseEntity<?> makeInvoice(
            @RequestParam final Long customerId,
            @RequestParam final Long addressId,
            @RequestBody final InvoiceRequest invoiceRequest) {
        return invoiceService.createAndSendInvoice(customerId, addressId, invoiceRequest);
    }

    @GetMapping("/get-best-worst-sellers")
    public ResponseEntity<?> getBestWorstSellers() {
        return invoiceService.getTopAndBottomSellers(LocalDateTime.now().minusMonths(3) , 5, 5);
    }


    @GetMapping("/get-best-sellers")
    public ResponseEntity<?> getBestSellers() {
        return invoiceService.getBestSellingItems(LocalDateTime.now().minusMonths(3), 5);
    }

    @GetMapping("/get-orders/{customer_id}")
    public ResponseEntity<?> getCustomerOrders(@PathVariable final Long customer_id) {
        return invoiceService.getOrders(customer_id);
    }


}
