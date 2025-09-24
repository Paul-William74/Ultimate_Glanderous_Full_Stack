package com.Ecommerce.demo.DTO.Cart.Testimonials;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public final class CartTestimonialProduct {
    private String name;
    private String image;
    private String price;
    private String category;
}