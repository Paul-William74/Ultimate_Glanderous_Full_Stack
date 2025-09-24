package com.Ecommerce.demo.Mapper.CartMapper;


import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.DTO.Cart.Testimonials.CartTestimonial;
import com.Ecommerce.demo.DTO.Cart.Testimonials.CartTestimonialProduct;
import com.Ecommerce.demo.Model.Product.Product;
import com.Ecommerce.demo.Model.Product.ProductImage;
import com.Ecommerce.demo.Model.Product.ProductPrice;
import com.Ecommerce.demo.Model.Review.Review;
import com.Ecommerce.demo.Model.User.Customer;
import org.mapstruct.Mapper;
import org.springframework.beans.factory.annotation.Autowired;

@Mapper(componentModel = "spring")
public abstract class  CartTestimonialMapper {

    @Autowired
    private Formatter formatter;

    public CartTestimonial toCartTestimonial(Review review, ProductPrice productPrice) {

        Customer customer = review.getCustomer();
        return new CartTestimonial(
                review.getText(),
                STR."\{customer.getFirstName()}  \{customer.getLastName()}",
                customer.getImgUrl(),
                review.getRating().intValue(),
                review.getCreatedAt().toString(),
                true,
                toTestimonialProduct(productPrice)

        );
    }

    private CartTestimonialProduct toTestimonialProduct(ProductPrice productPrice) {
        Product product = productPrice.getProduct();

        String imgUrl = product.getProductImages().stream()
                .filter(productImage -> productImage.getMaterial()
                        .equals(productPrice.getMaterial()))
                .findAny()
                .map(ProductImage::getImgUrl)
                .orElse(product.getName());

        Double price = productPrice.getDiscountAmount() > 0 ? productPrice.getDiscountAmount() :
                productPrice.getBasePrice();
        return new CartTestimonialProduct(product.getName(),
                imgUrl,
                formatter.getFormattedPrice(price),
                product.getJeweleryType().getType()
                );
    }
}
