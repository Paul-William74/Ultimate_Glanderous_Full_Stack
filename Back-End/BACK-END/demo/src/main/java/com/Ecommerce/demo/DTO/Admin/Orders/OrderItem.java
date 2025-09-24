package com.Ecommerce.demo.DTO.Admin.Orders;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public final class OrderItem {
    private String name;
    private String material;
    private String subtotal;
    private String price;
    private String discountPrice;
    private String discountPercentage;
    private int quantity;
    private boolean onSale;
    private String image;
}
