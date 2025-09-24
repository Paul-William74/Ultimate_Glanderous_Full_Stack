package com.Ecommerce.demo.Repository.Cart;

import com.Ecommerce.demo.Model.Cart.CART_STATUS;
import com.Ecommerce.demo.Model.Cart.Cart;
import com.Ecommerce.demo.Model.Cart.CartItem;
import com.Ecommerce.demo.Model.User.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CartRepo extends JpaRepository<Cart, Long> {

    Optional<Cart> findByCustomerAndCartStatus(Customer customer, CART_STATUS cartStatus);



    boolean existsByCustomerAndCartStatus(Customer customer, CART_STATUS cartStatus);
    List<Cart> findByCustomer(Customer customer);

    List<CartItem> findByCartStatus(CART_STATUS cartStatus);




    @Query("""
       SELECT CASE WHEN COUNT(ci) > 0 THEN TRUE ELSE FALSE END
       FROM Cart c 
       JOIN c.cartItemList ci 
       JOIN ci.productPrice pp 
       JOIN pp.product p 
       WHERE c.customer.id = :customerId 
         AND p.id = :productId 
         AND c.cartStatus = 'INACTIVE'
       """)
    boolean hasCustomerPurchasedProduct(@Param("customerId") Long customerId,
                                        @Param("productId") Long productId);

}
