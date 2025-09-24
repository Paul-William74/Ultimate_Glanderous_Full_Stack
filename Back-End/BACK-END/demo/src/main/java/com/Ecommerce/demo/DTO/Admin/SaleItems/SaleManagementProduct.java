package com.Ecommerce.demo.DTO.Admin.SaleItems;

import lombok.Data;
import lombok.RequiredArgsConstructor;

@Data
@RequiredArgsConstructor
public final class SaleManagementProduct {

    private final Long id;
    private final String name;
    private final String category;
    private final String price;
    private final String image;
    private final boolean onSale;
    private final String salePrice;
    private final int percentageOff;
    private final int wishlistCount;
    private final int cartCount;

    private final int score;
    private final Long productId;

}
