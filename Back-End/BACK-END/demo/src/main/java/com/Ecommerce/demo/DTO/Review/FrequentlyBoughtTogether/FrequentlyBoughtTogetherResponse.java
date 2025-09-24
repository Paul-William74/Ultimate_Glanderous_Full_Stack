package com.Ecommerce.demo.DTO.Review.FrequentlyBoughtTogether;


import lombok.Data;
import lombok.RequiredArgsConstructor;

import java.util.LinkedList;
import java.util.List;

@Data
@RequiredArgsConstructor
public final class FrequentlyBoughtTogetherResponse {

    private final List<FrequentlyBoughtProduct> products = new LinkedList<>();
    private final String totalPrice;
    private final String discountedPrice;
}
