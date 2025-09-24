package com.Ecommerce.demo.DTO.Product.Home;

import lombok.*;

@NoArgsConstructor
@AllArgsConstructor
@Data
@Builder
public final class BestSeller {

    private Long id;
    private String title;
    private String imgSrc;
    private String hoverImgSrc;
    private String price;
    private String oldPrice;
    private String badge;
    private String badgeType;
    private Boolean outOfStock;
    private String textColor;
    private String variantType;
    private String variantText;
    private Double rating;
}
