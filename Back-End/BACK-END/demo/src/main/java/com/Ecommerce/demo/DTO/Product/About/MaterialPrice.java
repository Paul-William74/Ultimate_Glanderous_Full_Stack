package com.Ecommerce.demo.DTO.Product.About;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public final class MaterialPrice {

    private String price;

    private String discountPrice;

    private boolean isOnSale;

    private String materialImageUrl;
}
