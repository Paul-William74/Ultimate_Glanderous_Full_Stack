package com.Ecommerce.demo.DTO.Wishlist;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public final class WishlistEntry {

    private String title;

    private String badge;

    private String price;

    private String oldPrice;

    private String imgSrc;

    private String hoverImgSrc;

    private boolean isOnSale;

    private Integer discountPercentage;

    private Long productPriceId;

    private Long id;

}
