package com.Ecommerce.demo.Service.Product;

import com.Ecommerce.demo.DTO.Product.Home.Hero.HeroContainer;
import com.Ecommerce.demo.DTO.Product.Home.RecommendedProduct;
import com.Ecommerce.demo.DTO.Product.Home.Testimonial;
import com.Ecommerce.demo.DTO.Product.Home.TrendyProduct;
import com.Ecommerce.demo.DTO.Product.Shop.ShopProduct;
import com.Ecommerce.demo.Mapper.HeroMapper.HeroMapper;
import com.Ecommerce.demo.Mapper.ProductMapper.SaleProductMapper;
import com.Ecommerce.demo.Mapper.ProductMapper.TestimonialMapper;
import com.Ecommerce.demo.Mapper.ProductMapper.TrendyProductMapper;
import com.Ecommerce.demo.Model.Product.*;
import com.Ecommerce.demo.Model.User.Customer;
import com.Ecommerce.demo.Repository.Product.ProductImageRepo;
import com.Ecommerce.demo.Repository.Product.ProductPriceRepo;
import com.Ecommerce.demo.Repository.Product.ProductsRepo;
import com.Ecommerce.demo.Repository.Review.ReviewRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.core.io.Resource;
import org.springframework.core.io.support.PathMatchingResourcePatternResolver;
import org.springframework.core.io.support.ResourcePatternResolver;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
@RequiredArgsConstructor
public class HomeService {

    private final ProductsRepo productsRepo;
    private final ReviewRepo reviewRepo;
    private final SaleProductMapper saleProductMapper;
    private final TrendyProductMapper trendyProductMapper;
    private final TestimonialMapper testimonialMapper;
    private final ProductPriceRepo productPriceRepo;
    private final ProductImageRepo productImageRepo;
    private final HeroMapper heroMapper;


    public ResponseEntity<List<RecommendedProduct>> getSaleProducts() {
        List<Product> products = reviewRepo.findDistinctProductsByRatingGreaterThanEqual(3.5);

        //get all product prices from all the various various products. only those that are on discount
        List<ProductPrice> productPriceOnSale = products.stream()
                .map(product -> product.getProductPrices().stream()
                        .filter(ProductPrice::isOnDiscount) //filter only those that are on discount
                        .findFirst() //take the first one if there are multiple prices on discount for that product
                        .orElse(null))
                .filter(Objects::nonNull)
                .limit(5)
                .toList();

        List<RecommendedProduct> recommended = this.saleProductMapper.recommendedProductList(productPriceOnSale);
        return ResponseEntity.ok(recommended);
    }

    public ResponseEntity<?> getTrendyCollection() {
        List<Product> products = productsRepo.findAllByIsActive(true);
        if (products.isEmpty()) {
            return ResponseEntity.ok(Collections.emptyList());
        }

        MATERIAL[] materials = MATERIAL.values();
        JEWELERY_TYPE[] types = JEWELERY_TYPE.values();

        Random random = new Random();
        List<Product> productList = Collections.emptyList();

        int maxAttempts = types.length * 2;
        int attempts = 0;

        while (productList.isEmpty() && attempts < maxAttempts) {
            MATERIAL material = materials[random.nextInt(materials.length)];
            JEWELERY_TYPE randomType = types[random.nextInt(types.length)];

            productList = products.stream()
                    .filter(p -> p.getJeweleryType() == randomType)
                    .limit(6)
                    .toList();

            attempts++;
        }

        List<TrendyProduct> trendyProducts = trendyProductMapper.mapToTrendyProducts(productList);
        return ResponseEntity.ok(trendyProducts);
    }

    public ResponseEntity<?> beforeYouLeaveProducts() {

        List<Product> products = this.productsRepo.findAllByIsActive(true);
        Collections.shuffle(products);

        List<Product> newList = products.stream()
                .filter(product -> product.getProductPrices().stream()
                        .anyMatch(ProductPrice::isActive)) // returns boolean
                .limit(3)
                .toList();

        List<TrendyProduct> shopProducts = this.trendyProductMapper.mapToTrendyProducts(newList);


        return ResponseEntity.ok(shopProducts);
    }



    public ResponseEntity<?> getAllProducts() {
        List<Product> products = productsRepo.findAllByIsActive(true);

        return ResponseEntity.ok("");
    }

    public ResponseEntity<?> getHighlyRatedProducts(int retrievingSize, Double ratingAmount) {
        Set<Customer> seenCustomers = new HashSet<>();
        Set<Product> seenProducts = new HashSet<>();

        // First sort by rating descending to prioritize higher ratings
        List<Testimonial> testimonials = reviewRepo.
                findByRatingGreaterThanEqualAndMaterialBoughtIsNotNull(ratingAmount)
                .stream()
                .sorted((r1, r2) -> Double.compare(r2.getRating(), r1.getRating())) // Highest first
                .filter(review ->seenCustomers.add(review.getCustomer())) // Unique customers
                .filter(review -> review.getProduct().isActive() &&  seenProducts.add(review.getProduct()))   // Unique products
                .limit(retrievingSize)
                .map(review -> {
                    Optional<ProductPrice> productPriceOpt = productPriceRepo.findByProductAndMaterial(
                            review.getProduct(),
                            review.getMaterialBought()
                    );

                    return productPriceOpt.map(productPrice -> {
                        Product product = review.getProduct();
                        String imgUrl = productImageRepo.findByProductAndMaterial(product, productPrice.getMaterial())
                                .stream().findFirst()
                                .map(ProductImage::getImgUrl)
                                .orElse(product.getName());

                        return testimonialMapper.toTestimonial(productPrice, review, imgUrl);
                    });
                })
                .filter(Optional::isPresent)
                .map(Optional::get)
                .toList();

        return ResponseEntity.ok(testimonials);
    }

    @Cacheable(sync = true, value ="hero-sliders")
    public ResponseEntity<?> getHeroSliders() {

        HeroContainer heroContainer = this.heroMapper.heroContainer();
        return ResponseEntity.ok(heroContainer);

    }
}
