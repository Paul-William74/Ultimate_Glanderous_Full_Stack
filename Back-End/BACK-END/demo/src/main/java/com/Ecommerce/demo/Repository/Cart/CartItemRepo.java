package com.Ecommerce.demo.Repository.Cart;

import com.Ecommerce.demo.Model.Cart.CART_STATUS;
import com.Ecommerce.demo.Model.Cart.Cart;
import com.Ecommerce.demo.Model.Cart.CartItem;
import com.Ecommerce.demo.Model.Product.ProductPrice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CartItemRepo extends JpaRepository<CartItem, Long> {

    List<CartItem> findByCartAndProductPrice(Cart cart, ProductPrice productPrice);
    List<CartItem> findByProductPriceAndCart_CartStatus(ProductPrice productPrice, CART_STATUS status);

    int countByProductPriceAndCart_CartStatus(ProductPrice productPrice, CART_STATUS cartStatus);
    List<CartItem> findAllByProductPrice(ProductPrice productPrice);
}
