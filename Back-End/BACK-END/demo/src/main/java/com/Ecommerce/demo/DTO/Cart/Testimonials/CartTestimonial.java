package com.Ecommerce.demo.DTO.Cart.Testimonials;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public final class CartTestimonial {
    private String text;
    private String author;
    private String avatar;
    private Integer rating;
    private String date;
    private Boolean verifiedPurchase;
    private CartTestimonialProduct cartTestimonialProduct;
}