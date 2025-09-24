package com.Ecommerce.demo.DTO.Cart;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashSet;
import java.util.Set;

@Data
@AllArgsConstructor
@NoArgsConstructor
public final class CartProduct {

    private Long id; //cart item id

    private String title;//

    private Integer quantity; // Quantity of the product in the cart

    private String imgSrc; // URL of the product image

    private Double size; // Size of the product

    private String formattedPrice;

    private String formattedUnitPrice;

    private Double price; // Price of the product

    private String variant;

    private Long productPriceId;

    private boolean addedGiftPackaging;
}
