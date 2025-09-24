package com.Ecommerce.demo.Controller.Product;
import com.Ecommerce.demo.DTO.Product.Home.RecommendedProduct;
import com.Ecommerce.demo.Service.Product.HomeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/products")
@RequiredArgsConstructor
public class HomeController {

    private final HomeService homeService;

    @GetMapping("/get-sale-products")
    public ResponseEntity<List<RecommendedProduct>> getSaleProducts() {
        return homeService.getSaleProducts();
    }


    @GetMapping("/hero-sliders")
    public ResponseEntity<?> heroSliders() {
        return homeService.getHeroSliders();
    }

    @GetMapping("/trendy-collection")
    public ResponseEntity<?> getTrendyCollection() {
        return  homeService.getTrendyCollection();
    }


    @GetMapping("/get-before-you-leave")
    public ResponseEntity<?> getBeforeYouLeaveProducts() {
        return homeService.beforeYouLeaveProducts();
    }
}
