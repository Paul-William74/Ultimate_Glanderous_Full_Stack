package com.Ecommerce.demo.Controller.Registration;

import com.Ecommerce.demo.DTO.Product.TestData.TestProduct;
import com.Ecommerce.demo.DTO.Register.Product.ProductImageRegisterDTO;
import com.Ecommerce.demo.DTO.Register.Product.ProductPriceRegisterDTO;
import com.Ecommerce.demo.DTO.Register.Product.ProductRegisterDTO;
import com.Ecommerce.demo.DTO.Register.UserRegisterDTO;
import com.Ecommerce.demo.Service.RegistrationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/registrations")
public class RegistrationController {

    private final RegistrationService registrationService;

    /**
     * Registers a new user.
     *
     * @param userRegisterDTO the user registration data
     * @return ResponseEntity with registration result
     */
    @PostMapping("/register-user")
    public ResponseEntity<?> register(@Valid @RequestBody final UserRegisterDTO userRegisterDTO) {
        return this.registrationService.registerUser(userRegisterDTO);
    }

    /**
     * Registers a new product.
     *
     * @param productRegisterDTO the product registration data
     * @return ResponseEntity with registration result
     */
    @PostMapping("/register-product")
    public ResponseEntity<?> register(@Valid @RequestBody final ProductRegisterDTO productRegisterDTO) {
        return this.registrationService.registerProduct(productRegisterDTO);
    }

    @PostMapping("/register-products")
    public ResponseEntity<?> register(@Valid @RequestBody final List<ProductRegisterDTO> productRegisterDTOList) {
        return this.registrationService.registerProducts(productRegisterDTOList);
    }


    @PostMapping("/register-basePrice/{product_id}")
    public ResponseEntity<?> register(
            @Valid @RequestBody final ProductPriceRegisterDTO productPriceRegisterDTO,
            @PathVariable final Long product_id)  {
        return this.registrationService.registerProductPrice(product_id, productPriceRegisterDTO);
    }


    @PostMapping("/register-image/{product_id}")
    public ResponseEntity<?> register(
            @Valid @RequestBody final ProductImageRegisterDTO productImageRegisterDTO,
            @PathVariable final Long product_id
            ) {
        return this.registrationService.registerImage(product_id, productImageRegisterDTO);
    }


    @PostMapping("/register-test-data")
    public ResponseEntity<?> registerTestData(@Valid @RequestBody List<ProductRegisterDTO> products) {
        return this.registrationService.registerTestData(products);
    }


    @PostMapping("/register-test-images")
    public ResponseEntity<?> registerTestImage(@Valid @RequestBody List<ProductImageRegisterDTO> productImageRegisterDTOS) {
        return this.registrationService.registerTestImage(productImageRegisterDTOS);
    }



    @PostMapping("/register-All-test-Data")
    public ResponseEntity<?> registerAllTestData(@Valid @RequestBody List<TestProduct> testData) {
        return this.registrationService.registerAllTestData(testData);
    }

}