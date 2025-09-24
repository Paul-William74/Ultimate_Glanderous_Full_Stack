package com.Ecommerce.demo.Mapper.Admin;

import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.DTO.Admin.ProducttManagement.Reading.AdminProduct;
import com.Ecommerce.demo.DTO.Admin.ProducttManagement.Reading.AdminProductImage;
import com.Ecommerce.demo.DTO.Admin.ProducttManagement.Reading.AdminProductPrice;
import com.Ecommerce.demo.Model.Product.*;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Mapper(componentModel = "spring")
public abstract class AdminProductsMapper {

    @Autowired
    private Formatter formatter;

    public List<String> mapGemStones(Set<GEMSTONE> gemstoneSet) {
        return gemstoneSet.stream()
                .map(GEMSTONE::getLabel)
                .toList();
    }

    public List<String> mapMaterials(List<ProductPrice> productPrices) {
        return productPrices.stream()
                .map(ProductPrice::getMaterial)
                .map(MATERIAL::getLabel)
                .toList();
    }

    public List<AdminProductPrice> mapProductPrices(List<ProductPrice> prices) {
        return prices.stream().map(price -> {
            AdminProductPrice dto = new AdminProductPrice();
            dto.setId(price.getId());
            dto.setActive(price.isActive());
            dto.setMaterial(price.getMaterial().getLabel());
            dto.setBasePrice(formatter.getFormattedPrice(price.getBasePrice()));
            dto.setBasePriceValue(price.getBasePrice());
            return dto;
        }).collect(Collectors.toList());
    }

    public List<AdminProductImage> mapProductImages(List<ProductImage> images) {
        return images.stream()
                .map(img -> AdminProductImage.builder()
                        .id(img.getId())
                        .imgUrl(img.getImgUrl())
                        .imageType(img.getImageType().getLabel())
                        .material(img.getMaterial().getLabel())
                        .build()
                )
                .collect(Collectors.toList());
    }


    public boolean mapActive(Product product) {
        return product.isActive();
    }

    public String mapJewelleryType(Product product) {
        return product.getJeweleryType().getType();
    }

    @Mapping(target = "gemStones", expression = "java(mapGemStones(product.getGemStones()))")
    @Mapping(target = "materials", expression = "java(mapProductPrices(product.getProductPrices()))")
    @Mapping(target = "productImages", expression = "java(mapProductImages(product.getProductImages()))")
    @Mapping(target = "isActive", expression = "java(mapActive(product))")
    @Mapping(target = "jeweleryType", expression = "java(mapJewelleryType(product))")
    public abstract AdminProduct toAdminProduct(Product product);

    public abstract List<AdminProduct> toAdminProducts(List<Product> productList);
}
