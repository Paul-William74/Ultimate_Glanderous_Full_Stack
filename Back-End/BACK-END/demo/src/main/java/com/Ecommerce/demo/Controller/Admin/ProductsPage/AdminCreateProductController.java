package com.Ecommerce.demo.Controller.Admin.ProductsPage;

import com.Ecommerce.demo.DTO.Admin.ProducttManagement.Creating.AdminCreateProduct;
import com.Ecommerce.demo.Service.User.Admin.ProductBasedCraud;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/admins")
@RequiredArgsConstructor
public class AdminCreateProductController {

    private final ProductBasedCraud productBasedCraud;

    @PostMapping("/add-product")
    public ResponseEntity<?> createProduct(@RequestBody final AdminCreateProduct adminCreateProduct) {
        return productBasedCraud.addProduct(adminCreateProduct);
    }



}
