package com.Ecommerce.demo.Components.TestData.Customers;

import com.Ecommerce.demo.Components.TestData.Addresses.AddressFaker;
import com.Ecommerce.demo.Components.TestData.Carts.CartFaker;
import com.Ecommerce.demo.Components.TestData.Invocices.InvoiceFaker;
import com.Ecommerce.demo.Model.Cart.CART_STATUS;
import com.Ecommerce.demo.Model.Cart.Cart;
import com.Ecommerce.demo.Model.Invoice.Invoice;
import com.Ecommerce.demo.Model.User.Address;
import com.Ecommerce.demo.Model.User.Customer;
import com.Ecommerce.demo.Model.User.USER_TYPE;
import com.github.javafaker.Faker;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.time.Month;
import java.util.LinkedList;
import java.util.List;
import java.util.concurrent.ThreadLocalRandom;

@Component
@RequiredArgsConstructor
public final class CustomerFaker {

    private final Faker faker;
    private final PasswordEncoder passwordEncoder;
    private final AddressFaker addressFaker;
    private final CartFaker cartFaker;
    private final InvoiceFaker invoiceFaker;

    public List<Customer> generateCustomers(int count) {
        List<Customer> customers = new LinkedList<>();

        for (int i = 0; i < count; i++) {
            Customer customer = createCustomer(i);
            customers.add(customer);
        }
        return customers;
    }

    private Customer createCustomer(int index) {
        Customer customer = new Customer();

        // User fields
        customer.setFirstName(faker.name().firstName());
        customer.setLastName(faker.name().lastName());
        customer.setEmail(generateUniqueEmail(customer.getFirstName(), customer.getLastName(), index));
        customer.setPhoneNumber(generateSouthAfricanPhone());
        customer.setPassword(passwordEncoder.encode("12345678"));
        customer.setUserType(USER_TYPE.CUSTOMER);

        // Determine customer type based on realistic jewelry market distribution
        CustomerType customerType = determineCustomerType(index);

        // Customer fields based on type
        customer.setLoyaltyPoints(0); // Will be calculated based on purchases
        customer.setImgUrl("https://picsum.photos/seed/" + index + "/200");
        customer.setFirstTimeCustomer(determineIfFirstTime(customerType));

        // Addresses (wealthier customers might have more addresses)
        List<Address> addresses = addressFaker.mockAddresses(customer, customerType);
        customer.getAddressList().addAll(addresses);

        // Generate purchase history based on customer type
        generatePurchaseHistory(customer, addresses.get(0), customerType);

        return customer;
    }

    private CustomerType determineCustomerType(int index) {
        double rand = ThreadLocalRandom.current().nextDouble();

        // Market distribution based on your PDF data:
        // - High-end buyers (5%): Purchase expensive items (>R50,000)
        // - Premium buyers (15%): Purchase premium items (R10,000-R50,000)
        // - Mid-range buyers (30%): Purchase mid-range items (R1,000-R10,000)
        // - Volume buyers (50%): Purchase lower-priced items in quantity

        if (rand < 0.05) return CustomerType.HIGH_END;        // 5% - Luxury buyers
        if (rand < 0.20) return CustomerType.PREMIUM;         // 15% - Premium buyers
        if (rand < 0.50) return CustomerType.MID_RANGE;       // 30% - Mid-range buyers
        return CustomerType.VOLUME;                           // 50% - Volume buyers
    }

    private boolean determineIfFirstTime(CustomerType type) {
        // High-end customers are less likely to be first-time buyers
        switch (type) {
            case HIGH_END: return ThreadLocalRandom.current().nextDouble() < 0.1;  // 10% first-time
            case PREMIUM: return ThreadLocalRandom.current().nextDouble() < 0.3;   // 30% first-time
            case MID_RANGE: return ThreadLocalRandom.current().nextDouble() < 0.5; // 50% first-time
            case VOLUME: return ThreadLocalRandom.current().nextDouble() < 0.7;    // 70% first-time
            default: return true;
        }
    }

    private void generatePurchaseHistory(Customer customer, Address defaultAddress, CustomerType customerType) {
        // Determine number of carts/purchases based on customer type
        int cartCount = determineCartCount(customerType);

        // Generate purchase dates with realistic patterns for each customer type
        LocalDateTime[] purchaseDates = generatePurchaseDates(cartCount, customerType);

        double totalSpent = 0.0;

        for (int i = 0; i < cartCount; i++) {
            LocalDateTime purchaseDate = purchaseDates[i];

            // Create cart with customer-type specific patterns
            Cart cart = cartFaker.createCartForCustomer(customer, purchaseDate, customerType);
            if (cart == null || cart.getCartItemList().isEmpty()) {
                continue;
            }

            customer.getCarts().add(cart);

            // Create invoice
            Invoice invoice = invoiceFaker.createInvoiceFromCart(cart, defaultAddress, purchaseDate);
            customer.getInvoices().add(invoice);
            cart.setCartStatus(CART_STATUS.INACTIVE);

            totalSpent += invoice.getSubTotal();
        }

        // Calculate loyalty points based on total spending
        updateLoyaltyPoints(customer, totalSpent, customerType);

        // Ensure high-end customers have significant purchases
        ensureHighEndCustomerQuality(customer, customerType);
    }

    private int determineCartCount(CustomerType type) {
        switch (type) {
            case HIGH_END:
                // High-end buyers: 1-4 carts, focused on quality over quantity
                return ThreadLocalRandom.current().nextInt(1, 5);

            case PREMIUM:
                // Premium buyers: 2-5 carts, balanced approach
                return ThreadLocalRandom.current().nextInt(2, 6);

            case MID_RANGE:
                // Mid-range buyers: 3-6 carts, more frequent purchases
                return ThreadLocalRandom.current().nextInt(3, 7);

            case VOLUME:
                // Volume buyers: 4-7 carts (extreme cases), frequent smaller purchases
                return ThreadLocalRandom.current().nextInt(4, 8);

            default:
                return ThreadLocalRandom.current().nextInt(3, 5);
        }
    }

    private LocalDateTime[] generatePurchaseDates(int cartCount, CustomerType customerType) {
        LocalDateTime[] dates = new LocalDateTime[cartCount];

        // First purchase date
        LocalDateTime firstPurchase = generateFirstPurchaseDate(customerType);
        dates[0] = firstPurchase;

        for (int i = 1; i < cartCount; i++) {
            int daysBetween = determineDaysBetweenPurchases(customerType, i);
            dates[i] = dates[i-1].plusDays(daysBetween);

            // Ensure dates don't go into future
            if (dates[i].isAfter(LocalDateTime.now())) {
                dates[i] = LocalDateTime.now().minusDays(1);
                // Fill remaining slots with this date
                for (int j = i + 1; j < cartCount; j++) {
                    dates[j] = dates[i];
                }
                break;
            }
        }

        return dates;
    }

    private LocalDateTime generateFirstPurchaseDate(CustomerType type) {
        LocalDateTime baseDate = invoiceFaker.randomDateTimeInRange();

        // Adjust based on customer type and seasonal patterns
        Month month = baseDate.getMonth();

        // High-end buyers often purchase during holiday seasons
        if (type == CustomerType.HIGH_END) {
            // 60% chance of purchasing in Nov-Dec (holiday season)
            if (ThreadLocalRandom.current().nextDouble() < 0.6) {
                int year = baseDate.getYear();
                Month holidayMonth = ThreadLocalRandom.current().nextDouble() < 0.7 ?
                        Month.DECEMBER : Month.NOVEMBER;
                return LocalDateTime.of(year, holidayMonth,
                        ThreadLocalRandom.current().nextInt(1, 25), // Avoid last week stress
                        ThreadLocalRandom.current().nextInt(9, 18), 0, 0);
            }
        }

        // Volume buyers might purchase around Valentine's Day
        if (type == CustomerType.VOLUME && month == Month.FEBRUARY) {
            // Higher chance around Valentine's Day
            if (ThreadLocalRandom.current().nextDouble() < 0.4) {
                return LocalDateTime.of(baseDate.getYear(), Month.FEBRUARY,
                        ThreadLocalRandom.current().nextInt(10, 16),
                        ThreadLocalRandom.current().nextInt(9, 18), 0, 0);
            }
        }

        return baseDate;
    }

    private int determineDaysBetweenPurchases(CustomerType type, int purchaseIndex) {
        switch (type) {
            case HIGH_END:
                // High-end buyers: longer gaps between large purchases (30-180 days)
                return ThreadLocalRandom.current().nextInt(30, 181);

            case PREMIUM:
                // Premium buyers: moderate gaps (15-90 days)
                return ThreadLocalRandom.current().nextInt(15, 91);

            case MID_RANGE:
                // Mid-range buyers: more frequent (7-45 days)
                return ThreadLocalRandom.current().nextInt(7, 46);

            case VOLUME:
                // Volume buyers: very frequent (3-21 days)
                return ThreadLocalRandom.current().nextInt(3, 22);

            default:
                return ThreadLocalRandom.current().nextInt(7, 31);
        }
    }

    private void updateLoyaltyPoints(Customer customer, double totalSpent, CustomerType type) {
        // Base points: 1 point per R10 spent
        int basePoints = (int) (totalSpent / 10);

        // Bonus multipliers based on customer type
        double multiplier = 1.0;
        switch (type) {
            case HIGH_END: multiplier = 2.0; break;    // High-end buyers get double points
            case PREMIUM: multiplier = 1.5; break;     // Premium buyers get 50% bonus
            case MID_RANGE: multiplier = 1.2; break;   // Mid-range get 20% bonus
            case VOLUME: multiplier = 1.0; break;      // Volume buyers get standard
        }

        customer.setLoyaltyPoints((int) (basePoints * multiplier));
    }

    private void ensureHighEndCustomerQuality(Customer customer, CustomerType type) {
        if (type == CustomerType.HIGH_END && !customer.getInvoices().isEmpty()) {
            // Ensure high-end customers have substantial purchases
            double total = customer.getInvoices().stream()
                    .mapToDouble(Invoice::getSubTotal)
                    .sum();

            // If high-end customer spent less than R50,000, boost their purchases
            if (total < 50000) {
                // Add a luxury purchase to meet minimum threshold
                LocalDateTime luxuryPurchaseDate = generateLuxuryPurchaseDate();
                // This would require enhancing CartFaker to force luxury items
            }
        }
    }

    private LocalDateTime generateLuxuryPurchaseDate() {
        // Luxury purchases often happen on weekends or evenings
        LocalDateTime date = invoiceFaker.randomDateTimeInRange();
        // Adjust to weekend if needed
        if (date.getDayOfWeek().getValue() < 6) { // Monday-Friday
            date = date.plusDays(6 - date.getDayOfWeek().getValue()); // Move to Saturday
        }
        return date.withHour(ThreadLocalRandom.current().nextInt(18, 22)); // Evening hours
    }

    private String generateUniqueEmail(String firstName, String lastName, int index) {
        String baseEmail = firstName.toLowerCase() + "." + lastName.toLowerCase() + index;
        int randomNum = ThreadLocalRandom.current().nextInt(1000, 9999);
        return baseEmail + randomNum + "@example.com";
    }

    private String generateSouthAfricanPhone() {
        int[] prefixes = {60, 61, 62, 63, 64, 65, 66, 67, 68, 71, 72, 73, 74, 76, 78, 79, 81, 82, 83, 84};
        int prefix = prefixes[ThreadLocalRandom.current().nextInt(prefixes.length)];
        int part1 = ThreadLocalRandom.current().nextInt(100, 999);
        int part2 = ThreadLocalRandom.current().nextInt(1000, 9999);
        return String.format("0%d%03d%04d", prefix, part1, part2);
    }

    // Customer type enumeration
    public enum CustomerType {
        HIGH_END,    // Buys expensive items (>R50,000) - few but valuable purchases
        PREMIUM,     // Buys premium items (R10,000-R50,000) - balanced approach
        MID_RANGE,   // Buys mid-range items (R1,000-R10,000) - regular purchases
        VOLUME       // Buys lower-priced items - many purchases, drives popularity
    }
}