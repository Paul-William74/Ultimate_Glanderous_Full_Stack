package com.Ecommerce.demo.Components.TestData.Carts;

import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class CartFakerRunner implements CommandLineRunner {

    private final CartFaker cartFaker;

    @Override
    public void run(String... args) throws Exception {
       // cartFaker.populateActiveCarts();
    }
}
