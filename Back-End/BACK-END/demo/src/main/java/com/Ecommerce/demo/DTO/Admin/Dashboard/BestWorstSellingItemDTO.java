package com.Ecommerce.demo.DTO.Admin.Dashboard;

import com.Ecommerce.demo.Model.Product.Product;
import com.Ecommerce.demo.Model.Product.ProductPrice;
import com.Ecommerce.demo.Model.Review.Review;
import lombok.Data;

@Data
public class BestWorstSellingItemDTO {
    private Long id;
    private String name;
    private String category;
    private String price;
    private Integer sales;
    private Double rating;
    private Integer reviews;
    private String badge;
    private String imageUrl;

    public BestWorstSellingItemDTO(ProductPrice productPrice, Long totalSales, String formattedPrice,
                                   Integer reviewsCount, String badge, String imgUrl) {

        Product product = productPrice.getProduct();

        this.name = product.getName();
        this.category = product.getJeweleryType().getType();
        this.price = formattedPrice;
        this.sales = totalSales != null ? totalSales.intValue() : 0;
        this.rating = product.getReviews().stream()
                .mapToDouble(Review::getRating)
                .average()
                .orElse(0.0);
        this.reviews = reviewsCount != null ? reviewsCount : 0;
        this.badge = badge;
        this.imageUrl = imgUrl;
    }
}

