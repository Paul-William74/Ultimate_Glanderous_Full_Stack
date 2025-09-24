package com.Ecommerce.demo.Mapper.ProductMapper;

import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.DTO.Product.Home.RecommendedProduct;
import com.Ecommerce.demo.Model.Product.Product;
import com.Ecommerce.demo.Model.Product.ProductImage;
import com.Ecommerce.demo.Model.Product.ProductPrice;
import org.mapstruct.Mapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.parameters.P;

import java.util.List;

@Mapper(componentModel = "spring")
public abstract class SaleProductMapper {


    @Autowired
    private Formatter formatter;


    public List<RecommendedProduct> recommendedProductList(List<ProductPrice> productPriceList) {

        return productPriceList.stream()
                .map(price -> {
                    Product product = price.getProduct();

                    String imgSrc = product.getProductImages().stream()
                              .filter(productImage ->
                                    productImage.getMaterial().equals(price.getMaterial()))
                            .findFirst()
                            .map(ProductImage::getImgUrl)
                            .orElse(product.getName());

                    return new RecommendedProduct(
                            product.getId(),
                            imgSrc,
                            product.getName(),
                            formatter.getFormattedPrice(price.getDiscountAmount()),
                            formatter.getFormattedPrice(price.getBasePrice())
                    );
                })
                .toList();
    }
}
