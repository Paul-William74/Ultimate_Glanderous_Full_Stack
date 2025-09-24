package com.Ecommerce.demo.Controller.Wishlist;

import com.Ecommerce.demo.Service.Wishlist.WishlistService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/wishlist")
public class WishlistController {


    private final WishlistService wishlistService;


    @PostMapping("/add-to-wishlist/{customerId}/{productPriceId}")
    public ResponseEntity<?> addToWishlist(
            @PathVariable final Long customerId,
            @PathVariable final Long productPriceId) {
        return wishlistService.addToWishlist(customerId, productPriceId);
    }


    @PostMapping("/remove-item/{wishlistItemId}")
    public ResponseEntity<?> removeFromWishlist(@PathVariable Long wishlistItemId) {
        return wishlistService.removeFromWishlist(wishlistItemId);
    }

    @GetMapping("/get-customer-list/{customerId}")
    public ResponseEntity<?> getCustomerWishlist(@PathVariable final Long customerId) {
        return wishlistService.getCustomerWishlist(customerId);
    }
}
