package com.Ecommerce.demo.Repository.Product;

import com.Ecommerce.demo.Model.Product.MATERIAL;
import com.Ecommerce.demo.Model.Product.Product;
import com.Ecommerce.demo.Model.Product.ProductImage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductImageRepo extends JpaRepository<ProductImage,Long> {


    List<ProductImage> findByProductAndMaterial(Product product, MATERIAL material);

    List<ProductImage> findAllByProductAndMaterial(Product product, MATERIAL material);
}
