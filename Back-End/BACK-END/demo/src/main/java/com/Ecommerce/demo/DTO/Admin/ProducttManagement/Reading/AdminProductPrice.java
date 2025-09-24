package com.Ecommerce.demo.DTO.Admin.ProducttManagement.Reading;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public final class AdminProductPrice {
    private Long id;
    private String material;
    private String basePrice;
    private Double basePriceValue;
    private boolean isActive;
    private Integer discountPercentage;


    private Long productId;
}