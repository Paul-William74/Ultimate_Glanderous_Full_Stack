package com.Ecommerce.demo.Controller.Product;

import com.Ecommerce.demo.Service.Product.HomeService;
import com.Ecommerce.demo.Service.Product.ShopService;
import jakarta.websocket.server.PathParam;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/products")
@RequiredArgsConstructor
public class ShopController {

    private final ShopService shopService;
    private final HomeService homeService;

    @GetMapping("/showcase-jewelleryTypes")
    public ResponseEntity<?> getJewelleriesByType() {
        return shopService.getAllJewelleryTypes();
    }

    @GetMapping("/showcase-allProducts")
    public ResponseEntity<?> getAllProducts() {
        return shopService.getAllShopProducts();
    }

    @GetMapping("/search-products")
    public ResponseEntity<?> getSearchedItems(@RequestParam("input") final String input) {
        return shopService.getSearchedProducts(input);
    }

    @GetMapping("/get-filters")
    public ResponseEntity<?> getAvailableFilters() {
        return shopService.getFilterOptions();
    }

    @GetMapping("/all")
    public ResponseEntity<?> getAllActiveProducts() {
        return shopService.getAllActiveProducts();
    }

    @GetMapping("/showcase-products-with-high-rated-reviews")
    public ResponseEntity<?> getHighlyRatedProducts(@RequestParam("sizeAmount") final Integer sizeAmount) {
        return homeService.getHighlyRatedProducts(sizeAmount, 4.0);
    }

    @GetMapping("/get-collection-list")
    public ResponseEntity<?> getCollectionProducts(@PathParam("jewelleryType") final String jewelleryType) {
        return shopService.getJewelleryTypes(jewelleryType);
    }

}
