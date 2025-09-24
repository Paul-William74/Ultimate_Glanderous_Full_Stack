package com.Ecommerce.demo.Mapper.Admin;


import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.DTO.Admin.Orders.TopPerforming;
import com.Ecommerce.demo.Model.Product.Product;
import com.Ecommerce.demo.Model.Product.ProductImage;
import com.Ecommerce.demo.Model.Product.ProductPrice;
import org.mapstruct.Mapper;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;
import java.util.Map;
import java.util.Objects;

@Mapper(componentModel = "spring")
public abstract class TopPerformingMapper {

    @Autowired
    private Formatter formatter;


    public List<TopPerforming> mapTopPerformingProducts(
            List<ProductPrice> topProducts,
            Map<ProductPrice, Integer> totalSales,
            Map<ProductPrice, Double> totalRevenue) {

        double grandTotalRevenue = totalRevenue.values().stream()
                .mapToDouble(Double::doubleValue)
                .sum();

        return topProducts.stream()
                .map(productPrice -> {
                    Product product = productPrice.getProduct();

                    String imgUrl = product.getProductImages().stream()
                            .filter(productImage -> productImage.getMaterial().equals(productPrice.getMaterial()))
                            .map(ProductImage::getImgUrl)
                            .findFirst()
                            .orElse(product.getName());

                    double revenue = totalRevenue.getOrDefault(productPrice, 0.0);
                    String formattedRevenue = formatter.getFormattedPrice(revenue);

                    String revenuePercentage = grandTotalRevenue > 0
                            ? String.format("%.1f%%", (revenue / grandTotalRevenue) * 100)
                            : "0%";

                    String imgHover = product.getProductImages().stream()
                            .filter(productImage -> productImage.getMaterial().equals(productPrice.getMaterial()))
                            .map(ProductImage::getImgUrl)
                            .filter(url -> !url.equals(imgUrl))
                            .findFirst()
                            .orElse(imgUrl);


                    return TopPerforming.builder()
                            .material(productPrice.getMaterial().getLabel())
                            .image(imgUrl)
                            .productPriceId(productPrice.getId())
                            .id(product.getId())
                            .name(product.getName())
                            .totalRevenue(formattedRevenue)
                            .badge(productPrice.isOnDiscount() ? "Sale" : null)
                            .badgeType(productPrice.isOnDiscount() ? "sale" : null)
                            .imgHover(imgHover)
                            .totalRevenuePercentage(revenuePercentage)
                            .totalSales(totalSales.get(productPrice))
                            .build();
                })
                .toList();
    }

}
