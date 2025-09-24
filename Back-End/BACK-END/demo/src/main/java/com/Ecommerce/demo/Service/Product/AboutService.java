package com.Ecommerce.demo.Service.Product;

import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.DTO.Product.About.AboutProduct;
import com.Ecommerce.demo.DTO.Product.About.AboutProductImage;
import com.Ecommerce.demo.DTO.Product.About.ProductAdditionalInformation;
import com.Ecommerce.demo.DTO.Product.Home.TrendyProduct;
import com.Ecommerce.demo.DTO.Review.FrequentlyBoughtTogether.FrequentlyBoughtProduct;
import com.Ecommerce.demo.DTO.Review.FrequentlyBoughtTogether.FrequentlyBoughtTogetherResponse;
import com.Ecommerce.demo.Mapper.ProductMapper.ProductMapper;
import com.Ecommerce.demo.Mapper.ProductMapper.TrendyProductMapper;
import com.Ecommerce.demo.Model.Cart.CART_STATUS;
import com.Ecommerce.demo.Model.Cart.CartItem;
import com.Ecommerce.demo.Model.Product.*;
import com.Ecommerce.demo.Repository.Cart.CartItemRepo;
import com.Ecommerce.demo.Repository.Cart.CartRepo;
import com.Ecommerce.demo.Repository.Product.ProductPriceRepo;
import com.Ecommerce.demo.Service.BaseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.atomic.AtomicReference;
import java.util.stream.Collectors;


@Service
@RequiredArgsConstructor
public class AboutService extends BaseService {

    private final ProductMapper productMapper;
    private final CartRepo cartRepo;
    private final TrendyProductMapper trendyProductMapper;
    private final ProductPriceRepo productPriceRepo;
    private final Formatter formatter;
    private final CartItemRepo cartItemRepo;

    /**
     * gets a product along with all its details
     * @param productId product ID to retrieve the product and its details
     * @return ResponseEntity containing the AboutProduct___ DTO with all the product details
     */
    public ResponseEntity<?> getProduct(Long productId) {

        Product product = this.findProduct(productId); //get the product by ID
        AboutProduct aboutProduct = this.productMapper.toAboutProduct(product);

        return ResponseEntity.ok(aboutProduct);
    }

    /**
     * Retrieves additional details about a product by its ID.
     * @param productId the ID of the product to retrieve additional details for
     * @return ResponseEntity containing the ProductAdditionalInformation DTO with additional product details
     */
    public ResponseEntity<?> getAdditionalDetails(Long productId) {
        Product product = this.findProduct(productId); //get the product by ID

        Set<MATERIAL> materials = product.getProductImages().stream()
                .map(ProductImage::getMaterial)
                .collect(Collectors.toSet());

        Set<GEMSTONE> gemstones = product.getGemStones();

        ProductAdditionalInformation productAdditionalInformation = new ProductAdditionalInformation(
                materials.stream().map(MATERIAL::getLabel).collect(Collectors.toList()),
                gemstones.stream().map(GEMSTONE::getLabel).collect(Collectors.toList())
        );

        return ResponseEntity.ok(productAdditionalInformation);
    }


    public ResponseEntity<?> getRecommendedProducts(Long product_id) {


        Product aboutPageProduct = findProduct(product_id);
        List<Product> products = this.productsRepo.findAllByIsActiveAndJeweleryType(true, aboutPageProduct.getJeweleryType());
        products.removeIf(product -> product.getId().equals(aboutPageProduct.getId()));
        Collections.shuffle(products);


        List<TrendyProduct> trendyProducts  = this.trendyProductMapper.mapToTrendyProducts(products.subList(0, 10));
        return ResponseEntity.ok(trendyProducts);
    }

    public ResponseEntity<?> getFrequentlyBoughtWith(Long productPriceId) {

        ProductPrice targetPrice = this.productPriceRepo.findById(productPriceId)
                .orElseThrow(() -> new RuntimeException("ProductPrice not found"));

        // Only consider carts that are completed (inactive)
        List<CartItem> purchasedCartItems = cartItemRepo.findAllByProductPrice(targetPrice).stream()
                .filter(cartItem -> cartItem.getCart().getCartStatus().equals(CART_STATUS.INACTIVE))
                .toList();

        // Map other ProductPrices bought together
        Map<ProductPrice, Long> frequencyMap = purchasedCartItems.stream()
                .flatMap(cartItem -> cartItem.getCart().getCartItemList().stream())
                .map(CartItem::getProductPrice) // exclude target
                .filter(productPrice -> !productPrice.getId().equals(productPriceId))
                .collect(Collectors.groupingBy(pp -> pp, Collectors.counting()));

        // Sort by frequency descending and limit top 4
        AtomicReference<Double> subtotal = new AtomicReference<>(0.0);
        AtomicReference<Double> discountSubtotal = new AtomicReference<>(0.0);

        List<FrequentlyBoughtProduct> topProducts = frequencyMap.entrySet().stream()
                .sorted((e1, e2) -> e2.getValue().compareTo(e1.getValue()))
                .limit(4)
                .map(entry -> {
                    ProductPrice pp = entry.getKey();
                    Product product = pp.getProduct();

                    String imgUrl = product.getProductImages().stream()
                            .filter(pi -> pi.getMaterial().equals(pp.getMaterial()))
                            .findFirst()
                            .map(ProductImage::getImgUrl)
                            .orElse(product.getName());

                    double price = pp.isOnDiscount() ? pp.getDiscountAmount() : pp.getBasePrice();
                    subtotal.updateAndGet(v -> v + price);

                    Double discPrice = 0.0;
                    if (pp.isOnDiscount()) {
                        double discountValue = pp.getBasePrice() - pp.getDiscountAmount();
                        discountSubtotal.updateAndGet(v -> v + discountValue);
                        discPrice = pp.getDiscountPercentage();
                    }

                    return new FrequentlyBoughtProduct(
                            product.getId(),
                            product.getName(),
                            formatter.getFormattedPrice(price),
                            imgUrl,
                            formatter.getFormattedPrice(discPrice)
                    );
                })
                .toList();

        String total = formatter.getFormattedPrice(subtotal.get());
        String discountSubtotal_ = formatter.getFormattedPrice(discountSubtotal.get());

        FrequentlyBoughtTogetherResponse response = new FrequentlyBoughtTogetherResponse(total, discountSubtotal_);
        response.getProducts().addAll(topProducts);

        return ResponseEntity.ok(response);
    }




    public ResponseEntity<?> getProductImages(Long productId) {

        Product product = findProduct(productId); //get the product

        List<AboutProductImage> aboutProductImageList = product.getProductImages().stream()
                .map(productImage -> new AboutProductImage(
                        productImage.getId(),
                        productImage.getImgUrl(),
                        productImage.getMaterial().getLabel()
                ))
                .toList();

        return ResponseEntity.ok(aboutProductImageList);
    }

}
