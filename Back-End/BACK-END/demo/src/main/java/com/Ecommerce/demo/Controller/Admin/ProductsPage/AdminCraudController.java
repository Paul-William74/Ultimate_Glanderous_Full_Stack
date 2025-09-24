package com.Ecommerce.demo.Controller.Admin.ProductsPage;

import com.Ecommerce.demo.DTO.Admin.ProducttManagement.Reading.AdminProductImage;
import com.Ecommerce.demo.DTO.Admin.ProducttManagement.Reading.AdminProductPrice;
import com.Ecommerce.demo.DTO.Admin.ProducttManagement.Updating.AdminProductBasics;
import com.Ecommerce.demo.Model.Product.IMAGE_TYPE;
import com.Ecommerce.demo.Service.User.Admin.AdminCraudService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/admins")
@RequiredArgsConstructor
public class AdminCraudController {

    private final AdminCraudService adminCraudService;

    //---removing methods---//

    @PutMapping("/removeProduct/{product_id}")
    public ResponseEntity<?> removeProduct(@PathVariable final Long product_id) {
        return adminCraudService.deleteProduct(product_id);
    }

    @PutMapping("/add-Product/{product_id}")
    public ResponseEntity<?> addProductBack(@PathVariable final Long product_id) {
        return  adminCraudService.bringBackProduct(product_id);
    }

    @PutMapping("/removeProductImage/{product_image_id}")
    public ResponseEntity<?> removeProductImage(final Long product_image_id) {
        return null ;
    }



    //---reading methods---//

    @GetMapping("/get-jewelry-types")
    public ResponseEntity<List<String>> jeweleryTypes() {
        return adminCraudService.getJewelleryTypes();
    }

    @GetMapping("/get-materials")
    public ResponseEntity<List<String>> getMaterials() {
        return adminCraudService.getMaterials();
    }

    @GetMapping("/get-gemstones")
    public ResponseEntity<List<String>> gemStoneTypes() {
        return adminCraudService.getGemstones();
    }

    @GetMapping("/get-image-types")
    public ResponseEntity<List<String>> getImageTypes() {
        return adminCraudService.getImageTypes();
    }

    @GetMapping("/get-all-products")
    public ResponseEntity<?> getAllProducts() {
        return adminCraudService.getAllProducts();
    }

    @GetMapping("/get-best-sellers")
    public ResponseEntity<?> getBestSellingItems() {
        return ResponseEntity.ok(this.adminCraudService.getBestSellingItems(LocalDateTime.now().minusMonths(2), LocalDateTime.now()));
    }


    //---editing methods---//

    @PutMapping("/edit-product-basic-info/{productId}")
    public ResponseEntity<?> editProductBasics(
            @PathVariable final Long productId,
            @RequestBody final AdminProductBasics productBasics) {
        return adminCraudService.editProductBasics(productId, productBasics);
    }


    @PostMapping("/edit-add-new-variant")
    public ResponseEntity<?> editAddProductPrice(
            @RequestBody final List<AdminProductPrice> productPrices
    ) {
        return adminCraudService.addEditProductPrice(productPrices);
    }


    @PostMapping("/edit-add-new-image")
    public ResponseEntity<?> editAddImagePrice(@RequestBody final List<AdminProductImage> adminProductImages) {
        return adminCraudService.addEditImagePrice(adminProductImages);
    }





    @PutMapping("/removeProductPrice/{product_price_id}")
    public ResponseEntity<?> removeProductPrice(@PathVariable final Long product_price_id){
        return adminCraudService.deleteProductPrice(product_price_id);
    }



    @DeleteMapping("/remove-image/{productImageId}")
    public ResponseEntity<?> removeImage(@PathVariable final Long productImageId) {
        return adminCraudService.deleteProductImage(productImageId);
    }




}
