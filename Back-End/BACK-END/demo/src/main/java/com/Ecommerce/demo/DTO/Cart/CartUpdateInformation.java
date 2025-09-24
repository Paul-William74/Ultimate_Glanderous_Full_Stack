package com.Ecommerce.demo.DTO.Cart;

import lombok.Data;
import lombok.RequiredArgsConstructor;


@Data
@RequiredArgsConstructor
public final class CartUpdateInformation {

    private final String updatedCartTotal;
    private final String updatedProductPrice;
    private final Long productPriceId;
}
