package com.Ecommerce.demo.Mapper.ProductMapper;

import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.Components.Sorter;
import com.Ecommerce.demo.DTO.Product.Home.TrendyProduct;
import com.Ecommerce.demo.Model.Product.MATERIAL;
import com.Ecommerce.demo.Model.Product.Product;
import com.Ecommerce.demo.Model.Product.ProductImage;
import com.Ecommerce.demo.Model.Product.ProductPrice;
import org.mapstruct.Mapper;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Mapper(componentModel = "spring")
public abstract class TrendyProductMapper {

    @Autowired private Sorter sorter;
    @Autowired private Formatter formatter;

    // Main method: maps a list of Products to a list of TrendyProducts
    public List<TrendyProduct> mapToTrendyProducts(List<Product> products) {
        return products.stream()
                .filter(this::isValidProduct)
                .map(this::mapToTrendyProduct)
                .toList();
    }

    public TrendyProduct mapToTrendyProduct(Product product) {
        // Map material -> first image
        Map<MATERIAL, String> materialToImage = product.getProductImages().stream()
                .collect(Collectors.toMap(
                        ProductImage::getMaterial,
                        ProductImage::getImgUrl,
                        (existing, replacement) -> existing
                ));

        List<ProductPrice> ascOrderPrices = sorter.sortProductPricesASC(product.getProductPrices());

        String basePrice;
        String discountPrice = null;
        String primaryImage;
        String secondaryImage = null;
        String badgeType = null;
        String badge = null;

        if (hasAnySale(product)) {
            // Sale badge
            badgeType = "sale";


            // Cheapest discounted price
            ProductPrice cheapestSale = product.getProductPrices().stream()
                    .filter(ProductPrice::isOnDiscount)
                    .min(Comparator.comparingDouble(ProductPrice::getDiscountAmount))
                    .orElse(null);

            if (cheapestSale != null) {
                basePrice = formatter.getFormattedPrice(cheapestSale.getBasePrice());
                discountPrice = formatter.getFormattedPrice(cheapestSale.getDiscountAmount());
                badge = STR."\{cheapestSale.getDiscountPercentage().intValue()}% OFF";

                // Primary image matches material of cheapest sale
                primaryImage = materialToImage.getOrDefault(
                        cheapestSale.getMaterial(),
                        product.getProductImages().get(0).getImgUrl()
                );

                // Secondary image: pick a different material if available
                secondaryImage = materialToImage.entrySet().stream()
                        .filter(e -> !e.getKey().equals(cheapestSale.getMaterial()))
                        .map(Map.Entry::getValue)
                        .findFirst()
                        .orElse(primaryImage);
            } else {
                // fallback to non-sale logic
                return mapNonSale(product, materialToImage, ascOrderPrices);
            }
        } else {
            // Non-sale product
            return mapNonSale(product, materialToImage, ascOrderPrices);
        }

        return new TrendyProduct(
                product.getId(),
                primaryImage,
                secondaryImage,
                product.getName(),
                discountPrice, // discount price
                basePrice,     // normal price
                badge,
                badgeType
        );
    }

    private TrendyProduct mapNonSale(Product product,
                                     Map<MATERIAL, String> materialToImage,
                                     List<ProductPrice> ascOrderPrices) {
        // Take first two unique material images
        List<String> imageUrls = materialToImage.values().stream()
                .limit(2)
                .toList();

        String basePrice = ascOrderPrices.size() > 1
                ? "From " + formatter.getFormattedPrice(ascOrderPrices.get(0).getBasePrice())
                : formatter.getFormattedPrice(ascOrderPrices.get(0).getBasePrice());

        return new TrendyProduct(
                product.getId(),
                !imageUrls.isEmpty() ? imageUrls.get(0) : product.getName(),
                imageUrls.size() > 1 ? imageUrls.get(1) : product.getName(),
                product.getName(),
                null, // no discount price
                basePrice,
                null,
                null
        );
    }


    private boolean hasAnySale(Product product) {
        return product.getProductPrices().stream()
                .anyMatch(pp -> pp.isActive() && pp.isOnDiscount());
    }

    private boolean isValidProduct(Product product) {
        return product.isActive() &&
                !product.getProductImages().isEmpty() &&
                !product.getProductPrices().isEmpty() &&
                product.getProductPrices().stream().anyMatch(ProductPrice::isActive);
    }

}
