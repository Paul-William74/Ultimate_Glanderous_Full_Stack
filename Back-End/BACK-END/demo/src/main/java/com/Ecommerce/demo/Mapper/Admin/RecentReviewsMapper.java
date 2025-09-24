package com.Ecommerce.demo.Mapper.Admin;

import com.Ecommerce.demo.Components.TimeManager;
import com.Ecommerce.demo.DTO.Admin.Dashboard.DashboardReview;
import com.Ecommerce.demo.Model.Review.Review;
import com.Ecommerce.demo.Model.User.Customer;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Mapper(componentModel = "spring")
public abstract class RecentReviewsMapper {

    @Autowired
    private TimeManager timeManager;

    public String mapCustomer(Review review) {
        Customer customer = review.getCustomer();
        return customer.getFirstName() + " " + customer.getLastName();
    }

    public String mapProduct(Review review) {
        String product = review.getProduct().getName();
        if(review.getMaterialBought() != null) {
            product += " in " + review.getMaterialBought().getLabel();
        }
        return product;
    }

    public String mapRating(Review review) {
        double rating = review.getRating();
        if (rating == (int) rating) {
            return String.valueOf((int) rating);
        } else {
            return String.valueOf(rating);
        }
    }

    public String timeAgo(Review review) {
        return timeManager.timeAgo(review.getCreatedAt());
    }

    public String mapAvatar(Review review) {
        // If customer has an image URL, use it, otherwise generate initials
        String imgUrl = review.getCustomer().getImgUrl();
        if (imgUrl != null && !imgUrl.trim().isEmpty())
            return imgUrl;
        else {
            // Generate initials from customer name
            Customer customer = review.getCustomer();
            return String.valueOf(customer.getFirstName().charAt(0)) +
                    String.valueOf(customer.getLastName().charAt(0));
        }
    }

    @Mapping(target = "customer", expression = "java(mapCustomer(review))")
    @Mapping(target = "product", expression = "java(mapProduct(review))")
    @Mapping(target = "rating", expression = "java(mapRating(review))")
    @Mapping(target = "date", expression = "java(timeAgo(review))")
    @Mapping(target = "avatar", expression = "java(mapAvatar(review))")
    @Mapping(target = "comment", source = "text")
    @Mapping(target = "id", source = "id")
    public abstract DashboardReview toDashboardReview(Review review);

    public List<DashboardReview> toDashboardReviews(List<Review> reviews) {
        if (reviews == null)
            return Collections.emptyList();
        return reviews.stream()
                .map(this::toDashboardReview)
                .collect(Collectors.toList());
    }
}