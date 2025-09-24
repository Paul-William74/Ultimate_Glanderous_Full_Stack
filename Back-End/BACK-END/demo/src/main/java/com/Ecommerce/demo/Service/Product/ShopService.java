package com.Ecommerce.demo.Service.Product;


import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.Components.Sorter;
import com.Ecommerce.demo.DTO.Product.Shop.Filters.FilterContainer;
import com.Ecommerce.demo.DTO.Product.Shop.ShopJewelleryShowcase;
import com.Ecommerce.demo.DTO.Product.Shop.ShopProduct;
import com.Ecommerce.demo.DTO.Product.Home.TrendyProduct;
import com.Ecommerce.demo.DTO.Searched.SearchProduct;
import com.Ecommerce.demo.Mapper.FilterMpper.FilterMapper;
import com.Ecommerce.demo.Mapper.ProductMapper.ShopProductMapper;
import com.Ecommerce.demo.Mapper.ProductMapper.TestimonialMapper;
import com.Ecommerce.demo.Mapper.ProductMapper.TrendyProductMapper;
import com.Ecommerce.demo.Model.Product.*;
import com.Ecommerce.demo.Repository.Product.ProductImageRepo;
import com.Ecommerce.demo.Repository.Product.ProductPriceRepo;
import com.Ecommerce.demo.Repository.Product.ProductsRepo;
import com.Ecommerce.demo.Repository.Review.ReviewRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ShopService {

    private final ProductsRepo productsRepo;
    private final Sorter sorter;
    private final Formatter formatter;
    private final TrendyProductMapper trendyProductMapper;
    private final ReviewRepo reviewRepo;
    private final ProductPriceRepo productPriceRepo;
    private final ProductImageRepo productImageRepo;
    private final TestimonialMapper testimonialMapper;
    private final ShopProductMapper shopProductMapper;
    private final FilterMapper filterMapper;

    public ResponseEntity<?> getJewelleryPiecesByType(String type) {

        JEWELERY_TYPE jeweleryType = JEWELERY_TYPE.getJewelleryTypeFromLabel(type);

        return null;
    }



    public ResponseEntity<?> getAllJewelleryTypes() {

        JEWELERY_TYPE[] jewelery_types = JEWELERY_TYPE.values();
        List<Product> products = this.productsRepo.findAll();

        Collections.shuffle(products);
        // Keep only the first product per jewellery type, skipping those with no prices
        Map<JEWELERY_TYPE, Product> productMap = products.stream()
                .filter(p ->  !p.getProductPrices().isEmpty()  &&
                        !p.getProductImages().isEmpty()
                        && p.isActive()) //only choose those that are active and complete to an extend
                .collect(LinkedHashMap::new,
                        (map, product) ->
                                map.putIfAbsent(product.getJeweleryType(), product),
                        LinkedHashMap::putAll);

        // Create a new list of products for response, each with one random price
        List<ShopJewelleryShowcase> responseProducts = productMap.values().stream()
                .map(product -> {

                    String imageUrl = product.getProductImages()
                            .stream()
                            .filter(img -> img.getImageType() == IMAGE_TYPE.PRIMARY
                            && product.equals(img.getProduct()))
                            .findFirst()
                            .map(ProductImage::getImgUrl)
                            .orElse(product.getName());


                    // Creating a DTO for response
                    return new ShopJewelleryShowcase(
                            product.getJeweleryType().getType(),
                            imageUrl);
                })
                .toList();

        return ResponseEntity.ok(responseProducts);
    }


    public ResponseEntity<?> getAllShopProducts() {

        List<Product> products = this.productsRepo.findAllByIsActive(true);
        List<Product> productList = products.stream()
                .filter(product -> !product.getProductPrices().isEmpty() &&
                        ! product.getProductImages().isEmpty())
                .toList();

        List<ShopProduct> shopProducts = this.shopProductMapper.mapToShopProducts(productList);
        return ResponseEntity.ok(shopProducts);
    }

    @Cacheable(sync = true, value = "filterOptions")
    public ResponseEntity<?> getFilterOptions() {

        List<Product> products = productsRepo.findAllByIsActive(true);

        List<Product> productList = products.stream()
                .filter(product ->
                        !product.getProductImages().isEmpty() &&
                                !product.getProductPrices().isEmpty()).
                toList();


        FilterContainer filterContainer = filterMapper.mapToFilterContainer(productList);



        return ResponseEntity.ok(filterContainer);
    }



    public ResponseEntity<?> getAllActiveProducts() {
        List<Product> products = productsRepo.findAll();

        List<TrendyProduct> trendyProducts = trendyProductMapper.mapToTrendyProducts(products);
        return ResponseEntity.ok(trendyProducts);
    }

    public ResponseEntity<?> getSearchedProducts(String input) {

        List<Product> searchedProducts = performSmartSearch(input);
        List<SearchProduct> searchProducts = new LinkedList<>();
        for(Product product: searchedProducts)
            searchProducts.add(new SearchProduct(
                    product.getName(),
                    null
            ));
        return ResponseEntity.ok(searchProducts);
    }

   // @Cacheable(sync = true, value = "products")
    private List<Product> getAllProducts() {
        return productsRepo.findAllByIsActive(true);
    }


    public ResponseEntity<?> getJewelleryTypes(String jewelleryType) {

        JEWELERY_TYPE jeweleryType =  JEWELERY_TYPE.getJewelleryTypeFromLabel(jewelleryType);
        List<Product> products = this.productsRepo.findAllByIsActiveAndJeweleryType(true, jeweleryType);

        List<TrendyProduct> collection = this.trendyProductMapper.mapToTrendyProducts(products);
        return ResponseEntity.ok(collection);
    }


    private List<Product> performSmartSearch(String input) {
        // Normalize input and split into tokens
        String[] inputs = input.trim().toLowerCase().split("\\s+");

        Set<JEWELERY_TYPE> matchedJewelryTypes = new HashSet<>();
        Set<MATERIAL> matchedMaterials = new HashSet<>();
        List<String> otherKeywords = new ArrayList<>();

        // Case-insensitive classification of tokens
        for (String token : inputs) {
            // Try to match jewelry type (case-insensitive)
            Optional<JEWELERY_TYPE> jewelryType = Arrays.stream(JEWELERY_TYPE.values())
                    .filter(j -> j.getType().equalsIgnoreCase(token))
                    .findFirst();

            if (jewelryType.isPresent()) {
                matchedJewelryTypes.add(jewelryType.get());
                continue;
            }

            // Try to match material (case-insensitive)
            Optional<MATERIAL> material = Arrays.stream(MATERIAL.values())
                    .filter(m -> m.getLabel().equalsIgnoreCase(token))
                    .findFirst();

            if (material.isPresent()) {
                matchedMaterials.add(material.get());
                continue;
            }

            // If neither, add to other keywords
            otherKeywords.add(token);
        }

        // Get all products from the cache
        List<Product> allProducts = getAllProducts();

        // Filter products
        return allProducts.stream()
                .filter(product -> {
                    // 1. Filter by jewelry type if specified
                    if (!matchedJewelryTypes.isEmpty() &&
                            (product.getJeweleryType() == null ||
                                    !matchedJewelryTypes.contains(product.getJeweleryType())))
                        return false;

                    // 2. Filter by material if specified (checking productPrices)
                    if (!matchedMaterials.isEmpty()) {
                        boolean hasMatchingMaterial = product.getProductPrices().stream()
                                .anyMatch(price -> price.getMaterial() != null &&
                                        matchedMaterials.contains(price.getMaterial()));

                        if (!hasMatchingMaterial) {
                            return false;
                        }
                    }

                    // 3. Filter by keywords
                    if (!otherKeywords.isEmpty()) {
                        String productName = product.getName() != null ?
                                product.getName().toLowerCase() : "";
                        String productDesc = product.getDescription() != null ?
                                product.getDescription().toLowerCase() : "";

                        boolean allKeywordsMatch = otherKeywords.stream()
                                .allMatch(keyword ->
                                        productName.contains(keyword) ||
                                                productDesc.contains(keyword));

                        if (!allKeywordsMatch) {
                            return false;
                        }
                    }
                    return true;
                })
                .collect(Collectors.toList());
    }
}
