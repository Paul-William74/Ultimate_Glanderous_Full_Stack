package com.Ecommerce.demo.Mapper.ProductMapper;


import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.DTO.Product.About.AboutProduct;
import com.Ecommerce.demo.DTO.Product.About.AboutProductImage;
import com.Ecommerce.demo.DTO.Product.About.AboutProductMaterialSelection;
import com.Ecommerce.demo.DTO.Product.About.MaterialPrice;
import com.Ecommerce.demo.DTO.Product.TestData.TestProduct;
import com.Ecommerce.demo.DTO.Register.Product.ProductRegisterDTO;
import com.Ecommerce.demo.Model.Product.*;
import com.Ecommerce.demo.Model.Review.Review;
import org.mapstruct.*;
import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.core.io.Resource;
import org.springframework.core.io.support.PathMatchingResourcePatternResolver;
import org.springframework.core.io.support.ResourcePatternResolver;

import java.io.IOException;
import java.util.*;
import java.util.stream.Collectors;


@Mapper(componentModel = "spring")
public abstract class ProductMapper {

    @Autowired private Formatter formatter;


    @Named("mapGemStonesEnum")
    public Set<GEMSTONE> mapGemStones(List<String> gemStones) {
        return gemStones.stream()
            .map(GEMSTONE::getGemStoneFromLabel)
            .collect(Collectors.toSet());
    }

    @Named("mapGemstonesString")
    public List<String> mapGemStones(Set<GEMSTONE> gemstones) {
        return gemstones.stream()
                .map(GEMSTONE::getLabel)
                .toList();
    }

    @Named("mapJewelleryType")
    public JEWELERY_TYPE mapJewelleryType(String jewelleryType) {
        return JEWELERY_TYPE.getJewelleryTypeFromLabel(jewelleryType);
    }

    public double mapTotalRating(List<Review> reviews) {
        return reviews.stream()
                .mapToDouble(Review::getRating)
                .sum();
    }

    public Map<String, MaterialPrice> mapMaterialToPrice(List<ProductPrice> productPrices)  {
        return productPrices.stream()
                .collect(Collectors.toMap(
                productPrice -> productPrice.getMaterial().getLabel(),
                productPrice -> new MaterialPrice(
                        formatter.getFormattedPrice(productPrice.getBasePrice()),
                        formatter.getFormattedPrice(productPrice.getDiscountAmount()),
                        productPrice.isOnDiscount(),
                        "Material Image")
                ));
    }

    public Map<String, List<String>> materialImages(List<ProductImage> productImages) {
        return productImages.stream()
                .collect(Collectors.groupingBy(
                        productImage -> productImage.getMaterial().getLabel(),
                        Collectors.mapping(
                            ProductImage::getImgUrl,
                            Collectors.toList()
                        )
                ));
    }

    public List<AboutProductImage> materialImagesToSlides(List<ProductImage> productImages) {
        return productImages.stream()
                .map(pi -> new AboutProductImage(
                        pi.getId(),
                        pi.getImgUrl(),
                        pi.getMaterial().getLabel()
                ))
                .collect(Collectors.toList());
    }

    public String imgUrl(List<ProductImage> productImages) {
        if(!productImages.isEmpty())
            return productImages.stream()
                    .findFirst()
                    .get()
                    .getImgUrl();

        return null;
    }

    public List<AboutProductMaterialSelection> buildMaterialSelections(Product product) {
        final String baseUrl = "http://localhost:8080";
        final String publicBasePath = "/images/MATERIAL/";

        // 1) Scan resources in MATERIAL folder
        Map<String, String> fileIndex;
        try {
            fileIndex = getFileIndex();
        } catch (IOException ex) {
            System.err.println(ex.getMessage());
            return Collections.emptyList();
        }

        // 2) Build result list
        List<AboutProductMaterialSelection> result = new ArrayList<>();
        for (ProductImage pi : product.getProductImages()) {

            MATERIAL material = pi.getMaterial();
            String key = material.getLabel().toUpperCase(Locale.ROOT);

            String matchedFilename = fileIndex.get(key);
            if (matchedFilename != null) {

                Optional<ProductPrice> optPrice = product.getProductPrices().stream()
                        .filter(pp -> pp.getMaterial() == material)
                        .findFirst();

                if (optPrice.isPresent()) {
                    ProductPrice priceInfo = optPrice.get();
                    Double basePrice = priceInfo.getBasePrice();
                    String formattedPrice = formatter.getFormattedPrice(basePrice);

                    // Check if product is on discount
                    boolean onSale = false;
                    String discountPrice = null;
                    String discountPercentage = null;





                    if (priceInfo.isOnDiscount()) {
                        onSale =true;
                        discountPrice = formatter.getFormattedPrice(priceInfo.getDiscountAmount());
                        discountPercentage = STR."\{priceInfo.getDiscountPercentage().intValue()}%";
                    }

                    AboutProductMaterialSelection dto = new AboutProductMaterialSelection(
                            optPrice.get().getId(),
                            material.getLabel(),                   // "Gold"
                            material.getLabel().toLowerCase(),     // "gold"
                            formattedPrice,
                            baseUrl + publicBasePath + matchedFilename,
                            discountPrice,
                            onSale,
                            discountPercentage
                    );
                    result.add(dto);
                }
            }
        }
        return result;
    }



    private static Map<String, String> getFileIndex() throws IOException {
        ResourcePatternResolver resolver = new PathMatchingResourcePatternResolver();
        Resource[] resources = resolver.getResources("classpath:/static/images/MATERIAL/*.*");

        Map<String, String> fileIndex = new HashMap<>();
        for (Resource res : resources) {
            String filename = res.getFilename();
            if (filename == null) continue;
            String nameNoExt = filename.replaceFirst("\\.[^.]+$", "");
            fileIndex.put(nameNoExt.toUpperCase(Locale.ROOT), filename);
        }
        return fileIndex;
    }


    @Mapping(target = "gemStones", source = "gemStones", qualifiedByName = "mapGemStonesEnum")
    @Mapping(target = "jeweleryType", source = "jeweleryType", qualifiedByName = "mapJewelleryType")
    public abstract Product toProduct(ProductRegisterDTO productRegisterDTO);

    @Mapping(target = "gemStones", source = "gemStones", qualifiedByName = "mapGemStonesEnum")
    @Mapping(target = "jeweleryType", source = "jeweleryType", qualifiedByName = "mapJewelleryType")
    public abstract Product toProduct(TestProduct product);

    @Mapping(target = "gemStones", source = "gemStones", qualifiedByName = "mapGemstonesString")
    @Mapping(target = "totalRating", expression = "java(mapTotalRating(product.getReviews()))")
    @Mapping(target = "materialImages", expression = "java(materialImages(product.getProductImages()))")
    @Mapping(target = "materialAndPrice", expression = "java(mapMaterialToPrice(product.getProductPrices()))")
    @Mapping(target = "imgSrc", expression = "java(imgUrl(product.getProductImages()))")
    @Mapping(target= "materialSelectionList", expression = "java(buildMaterialSelections(product))")
    @Mapping(target = "slides", expression = "java(materialImagesToSlides(product.getProductImages()))")
    public abstract AboutProduct toAboutProduct(Product product);

}
