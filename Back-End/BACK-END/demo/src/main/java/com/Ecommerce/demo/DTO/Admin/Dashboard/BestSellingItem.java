package com.Ecommerce.demo.DTO.Admin.Dashboard;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.math.BigInteger;

@Data
@NoArgsConstructor
public final class BestSellingItem {
    private Long productId;
    private String productName;
    private String material;
    private Long totalQuantity;
    private Long frequency;
    private BigDecimal totalRevenue;

    public BestSellingItem(Long productId, String productName, String material,
                           BigInteger totalQuantity, BigInteger frequency,
                           BigDecimal totalRevenue) {
        this.productId = productId;
        this.productName = productName;
        this.material = material;
        this.totalQuantity = totalQuantity.longValue();
        this.frequency = frequency.longValue();
        this.totalRevenue = totalRevenue;
    }
}
