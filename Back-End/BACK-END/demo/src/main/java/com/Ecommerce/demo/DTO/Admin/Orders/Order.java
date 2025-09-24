package com.Ecommerce.demo.DTO.Admin.Orders;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.LinkedList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public final class Order {
    private String id;
    private String customer;
    private String date;
    private List<OrderItem> orderItems = new LinkedList<>();
    private String total;
    private String status;
    private String shipping;
    private String customerEmail;
    private String shippingAddress;
    private String paymentMethod;

    private String tax;
    private String subtotal;
}
