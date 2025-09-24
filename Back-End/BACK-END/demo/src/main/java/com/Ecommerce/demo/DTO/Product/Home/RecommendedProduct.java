package com.Ecommerce.demo.DTO.Product.Home;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public final class RecommendedProduct {

    private Long id;

    private String imgSrc;

    private String title;

    private String oldPrice;

    private String price;
}
