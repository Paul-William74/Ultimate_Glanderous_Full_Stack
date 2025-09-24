package com.Ecommerce.demo.DTO.Product.Home;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data @AllArgsConstructor
public final class Testimonial {


    private Long productId;

    private String name;
    private String text;
    private String title;
    private String image;
    private String productName;
    private String price;
    private Double rating;
    private Boolean isOnDiscount;
    private final String delay = "2s";
}
