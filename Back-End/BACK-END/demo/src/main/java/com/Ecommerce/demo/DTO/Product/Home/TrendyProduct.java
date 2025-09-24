package com.Ecommerce.demo.DTO.Product.Home;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public final class TrendyProduct {

    private Long id;


    private String imgSrc;
    private String hoverImgSrc;

    private String title;

    private String price;
    private String oldPrice;

    private String badge;
    private String badgeType;



}
