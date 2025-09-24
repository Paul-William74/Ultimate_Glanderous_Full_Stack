package com.Ecommerce.demo.DTO.Admin.Orders;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public final class TopPerforming {

    private Long id;
    private Long productPriceId;
    private String name;
    private String image;
    private String imgHover;
    private String material;
    private String badge;
    private String badgeType;
    private String totalRevenue;
    private String totalRevenuePercentage;
    private Integer totalSales;
}
