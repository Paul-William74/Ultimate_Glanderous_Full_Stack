package com.Ecommerce.demo.DTO.Product.Shop;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public final class ShopJewelleryShowcase {

    private String label;

    private final Integer width = 800;
    private final Integer height = 800;

    private String image;
}
