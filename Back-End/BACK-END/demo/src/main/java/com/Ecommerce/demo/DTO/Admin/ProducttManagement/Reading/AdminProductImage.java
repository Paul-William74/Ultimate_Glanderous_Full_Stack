package com.Ecommerce.demo.DTO.Admin.ProducttManagement.Reading;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public final class AdminProductImage {
    private Long id;
    private String imgUrl;
    private String imageType;
    private Long productId;
    private String material;
}