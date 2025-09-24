package com.Ecommerce.demo.DTO.Cart;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public final class CartItemToAdd {

    private Long productPriceId;

    private boolean isOnSale;
    private Integer quantity;

}
