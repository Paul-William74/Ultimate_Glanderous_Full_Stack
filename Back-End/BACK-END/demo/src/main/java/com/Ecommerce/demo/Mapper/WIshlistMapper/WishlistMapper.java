package com.Ecommerce.demo.Mapper.WIshlistMapper;


import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.Components.Sorter;

import com.Ecommerce.demo.DTO.Wishlist.WishlistEntry;
import com.Ecommerce.demo.Model.Product.MATERIAL;
import com.Ecommerce.demo.Model.Product.Product;
import com.Ecommerce.demo.Model.Product.ProductImage;
import com.Ecommerce.demo.Model.Product.ProductPrice;
import com.Ecommerce.demo.Model.Wishlist.Wishlist;
import org.mapstruct.Mapper;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;


@Mapper(componentModel = "spring")
public abstract class WishlistMapper {

    @Autowired
    private Sorter sorter;
    @Autowired
    private Formatter formatter;



    public WishlistEntry toWishlistEntry(Wishlist wishlist) {

        ProductPrice productPrice = wishlist.getProductPrice();
        Product product = productPrice.getProduct();

        List<String> images = getImgUrls(product, productPrice.getMaterial());

        return new WishlistEntry(
                product.getName(),
                productPrice.isOnDiscount() ? "sale" : null,
                productPrice.isOnDiscount() ? formatter.getFormattedPrice(productPrice.getDiscountAmount()) : null ,
                formatter.getFormattedPrice(productPrice.getBasePrice()),
                !images.isEmpty() ? images.get(0) : product.getName(),
                images.size() > 1 ? images.get(1) : product.getName(),
                productPrice.isOnDiscount(),
                productPrice.isOnDiscount() ? productPrice.getDiscountPercentage().intValue() : null,
                productPrice.getId(),
                wishlist.getId()
        );
    }

    public List<WishlistEntry> toWishlistEntries(List<Wishlist> wishlists) {
        return wishlists.stream()
                .map(this::toWishlistEntry)
                .toList();
    }

    private List<String> getImgUrls(Product product, MATERIAL material) {
        return product.getProductImages().stream()
                .filter(productImage ->
                        productImage.getMaterial().equals(material)
                ).map(ProductImage::getImgUrl)
                .toList();

    }
}


