package com.Ecommerce.demo.Repository.Review;

import com.Ecommerce.demo.Model.Product.MATERIAL;
import com.Ecommerce.demo.Model.Product.Product;
import com.Ecommerce.demo.Model.Review.Review;
import com.Ecommerce.demo.Model.User.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ReviewRepo extends JpaRepository<Review, Long> {
    Optional<Review> findByCustomerIdAndProductId(Long customerId, Long productId);
    List<Review> findByProductId(Long product_id);
    List<Review> findAllByOrderByRatingDesc();
    List<Review> findByProductIdOrderByRatingDesc(Product product);
    List<Review> findByRatingGreaterThanEqualAndMaterialBoughtIsNotNull(Double rating);
    int countByProductId(Long productId);

    @Query("SELECT AVG(r.rating) FROM Review r WHERE r.product.id = ?1")
    double findAverageRatingByProductId(Long  product_id);

    @Query("SELECT DISTINCT r.product FROM Review r WHERE r.rating >= ?1")
    List<Product> findDistinctProductsByRatingGreaterThanEqual(Double rating);

    List<Review> findTop5ByOrderByCreatedAtDesc();

    List<Review> findAllByOrderByCreatedAtDesc();



    List<Review> findTop10ByProductAndMaterialBoughtOrderByRatingDesc(Product product, MATERIAL material);
}

