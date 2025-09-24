package com.Ecommerce.demo.Components.TestData.Addresses;


import com.Ecommerce.demo.Components.TestData.Customers.CustomerFaker;
import com.Ecommerce.demo.Model.User.Address;
import com.Ecommerce.demo.Model.User.Customer;
import com.github.javafaker.Faker;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import java.util.LinkedList;
import java.util.List;
import java.util.concurrent.ThreadLocalRandom;


@Component
@RequiredArgsConstructor
public final class AddressFaker {

    private final Faker faker;

    // Add this method to your existing AddressFaker class
    public List<Address> mockAddresses(Customer customer, CustomerFaker.CustomerType customerType) {
        List<Address> addresses = new LinkedList<>();
        int addressCount = determineAddressCount(customerType);

        for (int i = 0; i < addressCount; i++) {
            Address address = createAddress(customer); // First address is default
            addresses.add(address);
        }

        return addresses;
    }

    private int determineAddressCount(CustomerFaker.CustomerType customerType) {
        switch (customerType) {
            case HIGH_END:
                return ThreadLocalRandom.current().nextInt(2, 4); // 2-3 addresses
            case PREMIUM:
                return ThreadLocalRandom.current().nextInt(1, 3); // 1-2 addresses
            default:
                return 1; // Single address for most customers
        }
    }


    private Address createAddress(Customer customer) {
        return new Address(null, faker.address().zipCode(),
                faker.address().city(),
                faker.address().state(),
                faker.address().streetAddress(), customer);
    }
}
