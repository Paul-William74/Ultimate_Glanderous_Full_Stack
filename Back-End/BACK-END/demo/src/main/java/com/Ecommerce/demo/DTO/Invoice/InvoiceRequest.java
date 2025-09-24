package com.Ecommerce.demo.DTO.Invoice;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public final class InvoiceRequest {

    private double shippingFee;

    private double packagingFee;

}
