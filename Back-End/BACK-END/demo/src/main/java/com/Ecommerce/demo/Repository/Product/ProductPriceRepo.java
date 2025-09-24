package com.Ecommerce.demo.Repository.Product;

import com.Ecommerce.demo.Model.Product.MATERIAL;
import com.Ecommerce.demo.Model.Product.Product;
import com.Ecommerce.demo.Model.Product.ProductPrice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import javax.swing.text.html.Option;
import java.util.List;
import java.util.Optional;

@Repository
public interface ProductPriceRepo extends JpaRepository<ProductPrice,Long> {

    Optional<ProductPrice> findByProduct(Product product);
    Optional<ProductPrice> findByProductAndMaterial(Product product, MATERIAL material);

    List<ProductPrice> findByIdInAndOnDiscountTrue(List<Long> ids);

}
