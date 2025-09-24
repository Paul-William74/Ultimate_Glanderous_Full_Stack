package com.Ecommerce.demo.DTO.Product.Shop;


import com.Ecommerce.demo.Model.Product.Product;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public final class ShopProduct {

    private Long id;
    private Long productPriceId;

    private Double priceValue; // price value of the product on discount
    private Double oldPriceValue; // normal price value of the product

    private String title; //name of the product
    private String price; // price of the product on discount
    private String oldPrice; //normal price of the product
    private String imgSrc; //image of the product
    private String hoverImgSrc; //image of the product on hover
    private String category; //category of the product {the jewelry type}
    private String material; //the material of the product
    private String availability; //
    private Boolean outOfStock;
    private String badge; // on sale or not
    private String badgeType; // e.g., "new", "sale", "out of stock"
    private String variantText; // e.g., "Limited Edition"
    private String variantType; // e.g., "text", "color"
    private List<String> filterMaterials; // e.g., ["platinum", "gold", "silver"]

}
