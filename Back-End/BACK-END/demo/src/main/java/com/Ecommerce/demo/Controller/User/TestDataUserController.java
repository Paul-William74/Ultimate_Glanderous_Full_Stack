package com.Ecommerce.demo.Controller.User;

import com.Ecommerce.demo.DTO.Register.CustomerRegisterDTO;
import com.Ecommerce.demo.DTO.Register.ReviewTestData;
import com.Ecommerce.demo.Model.Product.Product;
import com.Ecommerce.demo.Model.Review.Review;
import com.Ecommerce.demo.Model.User.Customer;
import com.Ecommerce.demo.Model.User.USER_TYPE;
import com.Ecommerce.demo.Repository.Product.ProductsRepo;
import com.Ecommerce.demo.Repository.UserRepo;
import com.Ecommerce.demo.Service.RegistrationService;
import jakarta.transaction.Transactional;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;

import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.Arrays;
import java.util.LinkedList;
import java.util.List;
import java.util.Optional;

@RestController
@RequiredArgsConstructor
public class TestDataUserController {

    private final RegistrationService registrationService;
    private  final PasswordEncoder passwordEncoder;
    private final ProductsRepo productsRepo;
    private final UserRepo userRepo;

    @PostMapping("/register-users")
    @Transactional
    public ResponseEntity<?> registerUserData(@Valid @RequestBody CustomerRegisterDTO[] testDataArray) {
        List<CustomerRegisterDTO> testData = Arrays.asList(testDataArray);

        List<Customer> customerList = new LinkedList<>();

        for(CustomerRegisterDTO customerDTO: testData) {
            Customer customer = new Customer();
            customer.setFirstName(customerDTO.getFirstName());
            customer.setLastName(customerDTO.getLastName());
            customer.setEmail(customerDTO.getEmail());
            customer.setLoyaltyPoints(150);
            customer.setPassword(passwordEncoder.encode(customerDTO.getPassword()));
            customer.setUserType(USER_TYPE.CUSTOMER);

            List<Review> reviewsList = new LinkedList<>();
            for(ReviewTestData reviewTestData: customerDTO.getReviewTestDataList()) {
                Review review = new Review();

                Optional<Product> productOptional = this.productsRepo.findById(reviewTestData.getProductID());
                if(productOptional.isEmpty())
                    continue;

                review.setProduct(productOptional.get());
                review.setHeader(reviewTestData.getHeader());
                review.setText(reviewTestData.getText());
                review.setCustomer(customer);
                review.setRating(reviewTestData.getRating());
                review.setMaterialBought(null);

                reviewsList.add(review);
            }
            customer.getReviews().addAll(reviewsList);
            customerList.add(customer);
        }

        this.userRepo.saveAll(customerList);
        return ResponseEntity.ok("Users registered successfully");
    }

}
