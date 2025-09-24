package com.Ecommerce.demo.Mapper.ProductMapper;

import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.DTO.Product.Home.Testimonial;
import com.Ecommerce.demo.Model.Product.Product;
import com.Ecommerce.demo.Model.Product.ProductImage;
import com.Ecommerce.demo.Model.Product.ProductPrice;
import com.Ecommerce.demo.Model.Review.Review;
import org.mapstruct.Mapper;
import org.springframework.beans.factory.annotation.Autowired;

@Mapper(componentModel = "spring")
public abstract class TestimonialMapper {

    @Autowired
    private Formatter formatter;


    public Testimonial toTestimonial(ProductPrice productPrice, Review review, String imgUrl) {
        double price = productPrice.isOnDiscount() ? productPrice.getDiscountAmount() : productPrice.getBasePrice();
        boolean isOnDiscount = productPrice.isOnDiscount();

        Product product = productPrice.getProduct();
        String name = STR."\{review.getCustomer().getFirstName()}  \{review.getCustomer().getLastName()}";

        return new Testimonial(
                product.getId(),
                name,
                review.getText(),
                review.getHeader(),
                imgUrl,
                product.getName(),
                formatter.getFormattedPrice(price),
                review.getRating(),
                isOnDiscount
        );
    }
}
