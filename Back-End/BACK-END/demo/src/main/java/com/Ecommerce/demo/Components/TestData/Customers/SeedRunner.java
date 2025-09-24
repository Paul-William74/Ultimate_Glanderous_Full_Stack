package com.Ecommerce.demo.Components.TestData.Customers;


import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class SeedRunner implements CommandLineRunner {

    private final CustomerSeederParallelJokes seeder;

    public SeedRunner(CustomerSeederParallelJokes seeder) {
        this.seeder = seeder;
    }

    @Override
    public void run(String... args) throws Exception {
        int totalCustomers = 30; //adjust this number according to their computer speed bras
        //everytime you run your springboot spp it'll generate customer faske data sand add it to the database
        //you dont even notice its working you can be busy with other things.
        // if you wanna check the customers it make go to mysql and check the tables
       seeder.seedAllCustomers(totalCustomers);
    }
}
