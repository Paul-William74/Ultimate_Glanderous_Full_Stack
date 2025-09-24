package com.Ecommerce.demo.Repository.Wishlist;

import com.Ecommerce.demo.Model.Wishlist.Wishlist;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface WishlistRepo extends JpaRepository<Wishlist, Long> {
}
