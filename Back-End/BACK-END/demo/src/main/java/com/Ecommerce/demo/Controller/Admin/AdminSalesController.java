package com.Ecommerce.demo.Controller.Admin;

import com.Ecommerce.demo.Model.Product.Product;
import com.Ecommerce.demo.Service.User.Admin.AdminService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admins")
@RequiredArgsConstructor
public class AdminSalesController {

    private final AdminService adminService;

    public ResponseEntity<?> placeProductOnSale(Product product) {
        return null;
    }


    @PostMapping("/place-product-material-onSale")
    public ResponseEntity<?> placeProductWithAMaterialOnSale(
            @RequestBody final List<Long> product_price_ids,
            @RequestParam("percentOff") final Double percentOff) {
        return this.adminService.placeProductPriceOnSale(product_price_ids, percentOff);
    }

    @PostMapping("/place-product-materials-off-sale")
    public ResponseEntity<?> placeProductProductPricesOffSale(@RequestBody final List<Long> productPriceIds) {
        return this.adminService.removeProductPricesOnSale(productPriceIds);
    }


    @GetMapping("/sale-management-/all")
    public ResponseEntity<?> getAllItems(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int limit) {
        return this.adminService.getAllItems(page, limit);
    }



}

