package com.Ecommerce.demo.Service;

import com.Ecommerce.demo.Components.Publisher.NotificationHandler;
import com.Ecommerce.demo.DTO.Product.Admin.AdminProductImage;
import com.Ecommerce.demo.DTO.Product.TestData.TestPrice;
import com.Ecommerce.demo.DTO.Product.TestData.TestProduct;
import com.Ecommerce.demo.DTO.Register.Product.ProductImageRegisterDTO;
import com.Ecommerce.demo.DTO.Register.Product.ProductPriceRegisterDTO;
import com.Ecommerce.demo.DTO.Register.Product.ProductRegisterDTO;
import com.Ecommerce.demo.DTO.Register.AdminRegisterDTO;
import com.Ecommerce.demo.DTO.Register.CustomerRegisterDTO;
import com.Ecommerce.demo.DTO.Register.ReviewTestData;
import com.Ecommerce.demo.DTO.Register.UserRegisterDTO;
import com.Ecommerce.demo.Exception.User.UserNotFoundException;
import com.Ecommerce.demo.Mapper.ProductMapper.ProductMapper;
import com.Ecommerce.demo.Mapper.ProductMapper.ProductPriceMapper;
import com.Ecommerce.demo.Mapper.UserMapper;
import com.Ecommerce.demo.Model.Product.*;
import com.Ecommerce.demo.Model.Review.Review;
import com.Ecommerce.demo.Model.User.Admin;
import com.Ecommerce.demo.Model.User.Customer;
import com.Ecommerce.demo.Model.User.USER_TYPE;
import com.Ecommerce.demo.Model.User.User;
import com.Ecommerce.demo.Repository.Product.ProductImageRepo;
import com.Ecommerce.demo.Repository.Product.ProductsRepo;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.LinkedList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RegistrationService extends BaseService {

    private final BCryptPasswordEncoder passwordEncoder;
    private final UserMapper userMapper;
    private final ProductMapper productMapper;
    private final ProductPriceMapper productPriceMapper;
    private final NotificationHandler notificationHandler;
    private final ProductImageRepo productImageRepo;
    private final ProductsRepo productsRepo;



    public ResponseEntity<?> registerUser(UserRegisterDTO userRegisterDTO) {

        if (userRegisterDTO instanceof CustomerRegisterDTO customerRegisterDTO) {
            return handleCustomerRegistration(customerRegisterDTO);
        } else if (userRegisterDTO instanceof AdminRegisterDTO adminRegisterDTO) {
            return handleAdminRegistration(adminRegisterDTO);
        }
        throw new UserNotFoundException("User Could Not Be Found");
    }

    @Transactional
    public ResponseEntity<?> registerProduct(ProductRegisterDTO productRegisterDTO) {

        Product product = productMapper.toProduct(productRegisterDTO);
        ProductPrice productPrice = productPriceMapper.toProductPrice(productRegisterDTO.getProductPrice());
        productPrice.setProduct(product); //reference the product back

        product.getProductPrices().add(productPrice); //add that product price to the products list to save
        this.productsRepo.save(product); //save changes to the database
        return ResponseEntity.ok(product);
    }

    @Transactional
    public ResponseEntity<?> registerProducts(List<ProductRegisterDTO> productRegisterDTOList) {

        List<Product> products = new LinkedList<>();
        for(ProductRegisterDTO productRegisterDTO: productRegisterDTOList) {
            Product product = this.productMapper.toProduct(productRegisterDTO);
            ProductPrice productPrice = this.productPriceMapper.toProductPrice(productRegisterDTO.getProductPrice());

            productPrice.setProduct(product);
            product.getProductPrices().add(productPrice);
            products.add(product);
        }
        this.productsRepo.saveAll(products);
        return ResponseEntity.ok(products);
    }

    @Transactional
    public ResponseEntity<?> registerTestData( List<ProductRegisterDTO> proudct) {

        List<Product> products = new LinkedList<>();


        for(ProductRegisterDTO productRegisterDTO: proudct) {

            Product product = productMapper.toProduct(productRegisterDTO);

            List<ProductPrice> productPrices = new LinkedList<>();
            for(ProductPriceRegisterDTO productPrice  : productRegisterDTO.getPriceTestData()){

                ProductPrice p = this.productPriceMapper.toProductPrice(productPrice);
                p.setDiscountAmount(0.0);
                p.setActive(true);
                p.setProduct(product);
                productPrices.add(p);
            }
            product.setAllPrices(productPrices);
            products.add(product);
        }

        this.productsRepo.saveAll(products);
        List<Product> allProducts = productsRepo.findAllByIsActive(true);
        return ResponseEntity.ok("AWEH👍. Theres " + products.size() + " more products. And it total there's " + allProducts.size());
    }

    @Transactional
    public ResponseEntity<?> registerTestImage(List<ProductImageRegisterDTO> productImageRegisterDTOS) {

        List<ProductImage> productImages = new LinkedList<>();
        for(ProductImageRegisterDTO pm: productImageRegisterDTOS) {

            Product product= findProduct(pm.getProductId());
            productImages.add(new ProductImage(
                    MATERIAL.getMaterialFromLabel(pm.getMaterial()),
                    product,
                    pm.getImgUrl(),
                    IMAGE_TYPE.fromLabel(pm.getImageType())
            ));
        }

        this.productImageRepo.saveAll(productImages);
        return ResponseEntity.ok("");
    }

    @Transactional
    public ResponseEntity<?> registerUserData(List<CustomerRegisterDTO> testData) {

        List<Customer> cuatomList = new LinkedList<>();

        for(CustomerRegisterDTO customerDTO: testData) {


            Customer customer = new Customer();
            customer.setFirstName(customerDTO.getFirstName());
            customer.setLastName(customerDTO.getLastName());
            customer.setEmail(customerDTO.getEmail());
            customer.setLoyaltyPoints(150);
            customer.setPassword(passwordEncoder.encode(customerDTO.getPassword()));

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
            cuatomList.add(customer);
        }

        this.userRepo.saveAll(cuatomList);
        return ResponseEntity.ok("ggg");
    }

    @Transactional
    public ResponseEntity<?> registerAllTestData(List<TestProduct> testData) {

        List<Product> products = testData.stream().map(tp -> {
            Product product = this.productMapper.toProduct(tp);
            product.setActive(true);
            List<ProductPrice> prices = tp.getPriceTestData().stream()
                    .map(price -> {
                        ProductPrice productPrice = new ProductPrice();
                        productPrice.setDiscountAmount(0.0);
                        productPrice.setMaterial(MATERIAL.getMaterialFromLabel(price.getMaterial()));
                        productPrice.setDiscountPercentage(0.0);
                        productPrice.setBasePrice(price.getBasePrice());
                        productPrice.setOnDiscount(false);
                        productPrice.setActive(true);
                        productPrice.setProduct(product); //set the product reference
                        return productPrice;
                    })
                    .collect(Collectors.toList());
            product.setAllPrices(prices);
            List<ProductImage> images = tp.getTestImages().stream()
                    .map(image -> new ProductImage(
                            MATERIAL.getMaterialFromLabel(image.getMaterial()),
                            product,
                            image.getImgUrl(),
                            IMAGE_TYPE.fromLabel(image.getImageType())
                    ))
                    .toList();
            product.getProductImages().addAll(images);
            return product;


        }).collect(Collectors.toList());

        StringBuilder sb = new StringBuilder();
        testData.forEach(tp -> {
            sb.append("{");
            sb.append("\"name\":\"").append(tp.getName()).append("\",");
            sb.append("\"description\":\"").append(tp.getDescription()).append("\",");
            sb.append("\"category\":\"").append(tp.getGemStones().toString()).append("\",");
            sb.append("\"prices\":[");
            tp.getPriceTestData().forEach(price -> {
                sb.append("{");
                sb.append("\"amount\":").append(price.getBasePrice()).append(",");
                sb.append("\"material\":\"").append(price.getMaterial()).append("\",");
                sb.append("},");
            });
            if (!tp.getPriceTestData().isEmpty()) sb.setLength(sb.length() - 1); // remove last comma
            sb.append("],");
            sb.append("\"images\":[");
            tp.getTestImages().forEach(image -> {
                sb.append("{");
                sb.append("\"imgUrl\":\"").append(image.getImgUrl()).append("\",");
                sb.append("\"material\":\"").append(image.getMaterial()).append("\",");
                sb.append("\"imageType\":\"").append(image.getImageType()).append("\"");
                sb.append("},");
            });
            if (!tp.getTestImages().isEmpty()) sb.setLength(sb.length() - 1); // remove last comma
            sb.append("]");
            sb.append("},");
        });
        if (!testData.isEmpty()) sb.setLength(sb.length() - 1); // remove last comma
        String jsonLike = STR."[\{sb.toString()}]";



        this.productsRepo.saveAll(products); //save all entities to the database

        return ResponseEntity.ok(
                "AWE"
        );
    }

    public ResponseEntity<?> registerProductPrice(Long product_id, ProductPriceRegisterDTO productPriceRegisterDTO) {

        Product product = findProduct(product_id);
        ProductPrice productPrice = productPriceMapper.toProductPrice(productPriceRegisterDTO);
        productPrice.setProduct(product); // set the product reference;
        product.getProductPrices().add(productPrice);
        try {
            this.productsRepo.save(product);
        }catch (DataIntegrityViolationException ex) {
            return new ResponseEntity<>("Price Already Exists for " + product.getName() + " With Material {" +
                    productPriceRegisterDTO.getMaterial() + "}", HttpStatus.CONFLICT);
        }
        return ResponseEntity.ok(productPrice);
    }

    public ResponseEntity<?> registerImage(Long product_Id, ProductImageRegisterDTO productImageRegisterDTO) {

        MATERIAL material = MATERIAL.getMaterialFromLabel(productImageRegisterDTO.getMaterial());
        Product product = findProduct(product_Id);
        IMAGE_TYPE imageType = IMAGE_TYPE.fromLabel(productImageRegisterDTO.getImageType());

        boolean exists = product.getProductPrices().stream()
                .anyMatch(pp -> pp.getMaterial().equals(material));

        if(!exists)
            return ResponseEntity.badRequest().body("No " + product.getName() + " exists in " + material.getLabel());


        ProductImage productImage = new ProductImage(material, product, productImageRegisterDTO.getImgUrl(), imageType);

        ProductImage newImageEntry;
        try {
             newImageEntry= this.productImageRepo.save(productImage);
        }catch (DataIntegrityViolationException e) {
            return new ResponseEntity<>(STR."Image for: \{material.getLabel()} Already exists", HttpStatus.CONFLICT);
        }


        return ResponseEntity.ok(null);
    }

    private ResponseEntity<?> handleCustomerRegistration(CustomerRegisterDTO customerRegisterDTO) {

        Customer customer;
        if (customerRegisterDTO.getAddress() == null)
            customer = this.userMapper.mapDefaultCustomer(customerRegisterDTO);
        else
            customer = this.userMapper.toCustomerWishAddress(customerRegisterDTO);

        try {
            customer.setLoyaltyPoints(150); //give them 150 points for registering
            Customer customer_ = this.userRepo.save(customer);

            this.notificationHandler.publishSuccessfulUserRegistrationEmail(customer_);

            return ResponseEntity.ok(customer_);
        } catch (DataIntegrityViolationException ex) {
            return new ResponseEntity<>("Email Already Exists", HttpStatus.CONFLICT);
        }
    }

    private ResponseEntity<?> handleAdminRegistration(AdminRegisterDTO adminRegisterDTO) {

        User admin = this.userMapper.toAdmin(adminRegisterDTO);

        this.userRepo.save(admin);
        return ResponseEntity.ok("admin is a go");
    }

}
