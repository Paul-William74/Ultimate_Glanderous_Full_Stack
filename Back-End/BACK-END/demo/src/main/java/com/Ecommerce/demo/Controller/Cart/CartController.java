package com.Ecommerce.demo.Controller.Cart;


import com.Ecommerce.demo.DTO.Cart.CartItemToAdd;
import com.Ecommerce.demo.Service.Cart.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.parameters.P;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/carts")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;


    @GetMapping("/checkout-products/{customer_id}")
    public ResponseEntity<?> getCheckoutProducts(
            @PathVariable final Long customer_id) {
        return cartService.getCheckOutItems(customer_id);
    }


    @PostMapping("/add-to-cart/{customerId}")
    public ResponseEntity<?> addToCart(
            @PathVariable final Long customerId,
            @RequestBody final CartItemToAdd cartItemToAdd) {
        return cartService.addToCart(customerId, cartItemToAdd);
    }

    @GetMapping("/cart-size/{customerId}")
    public ResponseEntity<Integer> getCartSize(@PathVariable final Long customerId) {
        return cartService.getCartSize(customerId);
    }

    @DeleteMapping("/remove-from-cart/{customer_id}/{cart_item_id}")
    public ResponseEntity<?> removeItemFromCart(
          @PathVariable final Long customer_id,
          @PathVariable final Long cart_item_id
    ) {
        return  cartService.removeItem(customer_id, cart_item_id);
    }


    @PostMapping("/get-cart-testimonials/{customerId}")
    public ResponseEntity<?> getCartTestimonials(
           @RequestBody final List<Long> productPriceIds, @PathVariable Long customerId) {
        return cartService.cartTestimonials(productPriceIds, customerId);
    }


    @PostMapping("/add-gift-packaging")
    public ResponseEntity<?> addGiftPackaging(
            @PathVariable final Long customerId,
            @PathVariable final Double amount) {
        return cartService.addGiftPackaging(customerId, amount);
    }


    @PutMapping("/remove-gift-packaging/{customerId}")
    public ResponseEntity<?> removeGiftPackaging(@PathVariable final Long customerId) {
        return cartService.removeGiftPackaging(customerId);
    }


    @GetMapping("/get-customer-addresses/{customerId}")
    public ResponseEntity<?> getCustomerAddresses(@PathVariable Long customerId) {
        return cartService.getCustomerAddresses(customerId);
    }
}
