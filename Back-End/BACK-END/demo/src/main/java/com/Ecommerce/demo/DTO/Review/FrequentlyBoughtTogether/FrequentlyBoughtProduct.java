package com.Ecommerce.demo.DTO.Review.FrequentlyBoughtTogether;


import lombok.Data;
import lombok.RequiredArgsConstructor;

@Data
@RequiredArgsConstructor
public final class FrequentlyBoughtProduct {

    private final Long id;
    private final String name;
    private final String priceNew;
    private final String image;
    private final String priceOld;
    private final boolean isCurrentProduct = false;
    private final boolean isRequired = false;
}
