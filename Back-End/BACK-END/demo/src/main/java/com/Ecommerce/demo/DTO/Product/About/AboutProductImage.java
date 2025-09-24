package com.Ecommerce.demo.DTO.Product.About;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public final class AboutProductImage {
    private Long id;
    private String imgSrc;
    private String color;
}
