package com.Ecommerce.demo.Controller.TestDataController;


import com.Ecommerce.demo.Components.TestData.Customers.CustomerFaker;
import com.Ecommerce.demo.Model.User.Customer;
import com.Ecommerce.demo.Repository.UserRepo;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;


@RestController
@RequestMapping("/TestData")
@RequiredArgsConstructor
public class TestDataController {

    private final CustomerFaker customerFaker;
    private final UserRepo userRepo;

    @Transactional
    @PostMapping("/register-test-customers")
    public ResponseEntity<?> addTestData() {

        List<Customer> customerList = customerFaker.generateCustomers(60000);

        userRepo.saveAll(customerList);
        return ResponseEntity.ok(STR."generated and saved \{customerList.size()} customers");
    }
}
