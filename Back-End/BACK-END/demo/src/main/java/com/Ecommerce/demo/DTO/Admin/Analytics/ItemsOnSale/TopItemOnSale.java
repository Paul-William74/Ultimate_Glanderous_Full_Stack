package com.Ecommerce.demo.DTO.Admin.Analytics.ItemsOnSale;


import lombok.Data;
import lombok.RequiredArgsConstructor;

@Data
@RequiredArgsConstructor
public final class TopItemOnSale {

    private final Long id;
    private final String name;
    private final String originalPrice;
    private final String salePrice;
    private final String percentage;
    private final String material;
    private final Integer saleVolume;
    private final String imageUrl;
}
