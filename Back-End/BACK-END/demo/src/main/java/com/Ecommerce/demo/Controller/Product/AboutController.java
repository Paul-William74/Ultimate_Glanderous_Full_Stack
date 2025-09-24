package com.Ecommerce.demo.Controller.Product;

import com.Ecommerce.demo.Service.Product.AboutService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/products")
@RequiredArgsConstructor
public class AboutController {

    private final AboutService aboutService;

    /**
     * Retrieves a product by its ID.
     *
     * @param productId the ID of the product to retrieve
     * @return ResponseEntity containing the product details
     */
    @GetMapping("/getProduct/{productId}")
    public ResponseEntity<?> getProduct(@PathVariable final Long productId) {
        return aboutService.getProduct(productId);
    }

    /**
     * Retrieves additional details about a product by its ID.
     *
     * @param productId the ID of the product to retrieve additional details for
     * @return ResponseEntity containing the additional product details
     */
    @GetMapping("/getProductAdditionalDetails/{productId}")
    public ResponseEntity<?> getProductAdditionalDetails(@PathVariable Long productId) {
        return aboutService.getAdditionalDetails(productId);
    }


    @GetMapping("/getRecommendedProducts/{product_id}")
    public ResponseEntity<?> getRecommendedProducts(
            @PathVariable final Long product_id
    ) {
        return aboutService.getRecommendedProducts(product_id);
    }



    @GetMapping("/Product-images/{productId}")
    public ResponseEntity<?> getAboutProductImages(@PathVariable final Long productId){
        return aboutService.getProductImages(productId);
    }


    @GetMapping("/get-products-sold-with-item/{productPriceId}")
    public ResponseEntity<?> getFrequentlyBoughtTogether(@PathVariable final Long productPriceId) {
        return aboutService.getFrequentlyBoughtWith(productPriceId);
    }


}
