package com.Ecommerce.demo.Mapper.ProductMapper;

import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.Components.Sorter;
import com.Ecommerce.demo.DTO.Product.Shop.ShopProduct;
import com.Ecommerce.demo.Model.Product.*;
import org.mapstruct.Mapper;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.stream.Collectors;

@Mapper(componentModel = "spring")
public abstract class ShopProductMapper {

    @Autowired
    private Formatter formatter;

    @Autowired
    private Sorter sorter;

    // Main method: maps a list of Products to a list of ShopProduct
    public List<ShopProduct> mapToShopProducts(List<Product> products) {
        return products.stream()
                .filter(this::isValidProduct)
                .flatMap(product -> mapToShopProducts(product).stream())
                .filter(Objects::nonNull)
                .collect(Collectors.toList());
    }

    public List<ShopProduct> mapToShopProducts(Product product) {
        // Group images by material
        Map<MATERIAL, List<String>> materialToImages = product.getProductImages().stream()
                .collect(Collectors.groupingBy(
                        ProductImage::getMaterial,
                        Collectors.mapping(ProductImage::getImgUrl, Collectors.toList())
                ));

        // Get only active product prices
        List<ProductPrice> activePrices = product.getProductPrices().stream()
                .filter(ProductPrice::isActive)
                .toList();

        if (activePrices.isEmpty()) {
            return List.of();
        }

        return activePrices.stream()
                .map(price -> mapToShopProduct(product, price, materialToImages))
                .filter(Objects::nonNull)
                .collect(Collectors.toList());
    }

    private ShopProduct mapToShopProduct(Product product, ProductPrice price, Map<MATERIAL, List<String>> materialToImages) {
        MATERIAL material = price.getMaterial();

        // Get images for this specific material
        List<String> materialImages = materialToImages.getOrDefault(material, List.of());

        // Determine primary and hover images - both from the same material
        String imgSrc;
        String imgHoverSrc;

        if (!materialImages.isEmpty()) {
            imgSrc = materialImages.get(0);

            // For hover image, try to find a different image of the same material
            imgHoverSrc = materialImages.stream()
                    .filter(url -> !url.equals(imgSrc))
                    .findFirst()
                    .orElse(imgSrc); // Fallback to same image if only one available
        } else {
            // Fallback: try to get any image from the product
            imgSrc = product.getProductImages().stream()
                    .findFirst()
                    .map(ProductImage::getImgUrl)
                    .orElse(null);

            imgHoverSrc = imgSrc;
        }

        // Build price strings based on this specific price
        String priceStr;
        String oldPrice = null;
        Double priceValue;
        Double oldPriceValue;

        if (price.isOnDiscount()) {
            priceStr = formatter.getFormattedPrice(price.getDiscountAmount());
            oldPrice = formatter.getFormattedPrice(price.getBasePrice());
            priceValue = price.getDiscountAmount();
            oldPriceValue = price.getBasePrice();
        } else {
            priceStr = formatter.getFormattedPrice(price.getBasePrice());
            priceValue = price.getBasePrice();
            oldPriceValue = price.getBasePrice();
        }

        // Build filter materials list from all active prices
        List<String> filterMaterials = product.getProductPrices().stream()
                .filter(ProductPrice::isActive)
                .map(pp -> pp.getMaterial().getLabel())
                .distinct()
                .collect(Collectors.toList());

        return ShopProduct.builder()
                .id(product.getId())
                .productPriceId(price.getId())
                .title(STR."\{product.getName()}  \{material.getLabel()}")
                .price(priceStr)
                .oldPrice(oldPrice)
                .oldPriceValue(oldPriceValue)
                .priceValue(priceValue)
                .imgSrc(imgSrc)
                .hoverImgSrc(imgHoverSrc)
                .category(product.getJeweleryType().getType())
                .material(material.getLabel())
                .availability(null)
                .outOfStock(null)
                .badge(price.isOnDiscount() ? "Sale" : null)
                .badgeType(price.isOnDiscount() ? "sale" : null)
                .variantText(null)
                .variantType(null)
                .filterMaterials(filterMaterials)
                .build();
    }

    private boolean isValidProduct(Product product) {
        return product.isActive() &&
                !product.getProductImages().isEmpty() &&
                product.getProductPrices().stream().anyMatch(ProductPrice::isActive);
    }
}