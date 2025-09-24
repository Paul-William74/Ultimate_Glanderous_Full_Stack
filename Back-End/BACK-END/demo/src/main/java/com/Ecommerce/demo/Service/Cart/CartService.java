package com.Ecommerce.demo.Service.Cart;


import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.DTO.Address.AddressDTO;
import com.Ecommerce.demo.DTO.Cart.CartItemToAdd;
import com.Ecommerce.demo.DTO.Cart.CartProduct;
import com.Ecommerce.demo.DTO.Cart.CartProductsContainer;
import com.Ecommerce.demo.DTO.Cart.CartUpdateInformation;
import com.Ecommerce.demo.DTO.Cart.GiftPackaging.GiftPackagingInfo;
import com.Ecommerce.demo.DTO.Cart.Testimonials.CartTestimonial;
import com.Ecommerce.demo.Mapper.AddressMapper.AddressMapper;
import com.Ecommerce.demo.Mapper.CartMapper.CartMapper;
import com.Ecommerce.demo.Mapper.CartMapper.CartTestimonialMapper;
import com.Ecommerce.demo.Model.Cart.CART_STATUS;
import com.Ecommerce.demo.Model.Cart.Cart;
import com.Ecommerce.demo.Model.Cart.CartItem;
import com.Ecommerce.demo.Model.Product.Product;
import com.Ecommerce.demo.Model.Product.ProductImage;
import com.Ecommerce.demo.Model.Product.ProductPrice;
import com.Ecommerce.demo.Model.Review.Review;
import com.Ecommerce.demo.Model.User.Customer;
import com.Ecommerce.demo.Repository.Cart.CartItemRepo;
import com.Ecommerce.demo.Repository.Product.ProductPriceRepo;
import com.Ecommerce.demo.Repository.Review.ReviewRepo;
import com.Ecommerce.demo.Service.BaseService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.*;

@Service
@RequiredArgsConstructor
public class CartService extends BaseService {


    private final CartMapper cartMapper;
    private final Formatter formatter;
    private final ProductPriceRepo productPriceRepo;
    private final CartItemRepo cartItemRepo;
    private final ReviewRepo reviewRepo;
    private final AddressMapper addressMapper;
    private final CartTestimonialMapper cartTestimonialMapper;

    public ResponseEntity<?> getCartItems(Long customerId) {

        Customer customer = this.findCustomer(customerId); //find the customer by ID
        Optional<Cart> cart = this.findCustomerCart(customer, CART_STATUS.ACTIVE); //find that customer's active cart

        return ResponseEntity.ok("");
    }


    @Transactional
    public ResponseEntity<?> addToCart(Long customerId, CartItemToAdd cartItemToAdd) {
        Customer customer = findCustomer(customerId); //find the customer
        Optional<Cart> optionalCart = this.cartRepo.findByCustomerAndCartStatus(customer, CART_STATUS.ACTIVE);

        if(optionalCart.isEmpty())
            return addToNewCart(customer, cartItemToAdd);
        return addToExistingCart(customer, optionalCart.get(), cartItemToAdd);
    }

    @Transactional
    public ResponseEntity<?> afterLoggedInAddToCart(Long customerId, List<CartItemToAdd> cartItemToAddList) {
        Customer customer = findCustomer(customerId);
        Optional<Cart> optionalCart = this.cartRepo.findByCustomerAndCartStatus(customer, CART_STATUS.ACTIVE);

        return null;
    }

    public ResponseEntity<Integer> getCartSize(Long customerId) {

        Customer customer = findCustomer(customerId);

        return this.findCustomerCart(customer, CART_STATUS.ACTIVE)
                .map(cart -> ResponseEntity.ok(cart.getCartItemList().stream()
                        .mapToInt(CartItem::getQuantity)
                        .sum())
                )
                .orElse(ResponseEntity.ok(0));
    }

    public ResponseEntity<?> getCheckOutItems(Long customerId) {
        Customer customer = findCustomer(customerId);
        Cart cart = this.findCustomerCart(customer, CART_STATUS.ACTIVE)
                .orElse(new Cart());

        List<CartProduct> cartProducts = new LinkedList<>();


        for(CartItem cartItem: cart.getCartItemList()) {
            Product product = cartItem.getProductPrice().getProduct();
            ProductPrice productPrice = cartItem.getProductPrice();

            String imgUrl = product.getProductImages().stream()
                    .filter(productImage -> productImage.getMaterial().equals(productPrice.getMaterial()))
                    .findAny()
                    .map(ProductImage::getImgUrl)
                    .orElse(null);


            String formattedPrice = formatter.getFormattedPrice(
                    productPrice.isOnDiscount() ? productPrice.getDiscountAmount() * cartItem.getQuantity() :
                            productPrice.getBasePrice() * cartItem.getQuantity() );

            Double price = productPrice.isOnDiscount() ? productPrice.getDiscountAmount() : productPrice.getBasePrice();

            CartProduct cartProduct = new CartProduct(
                    cartItem.getId(),
                    product.getName(),
                    cartItem.getQuantity(),
                    imgUrl,
                    null,
                   formattedPrice,
                    formatter.getFormattedPrice(price),
                    price,
                    productPrice.getMaterial().getLabel(),
                    productPrice.getId(),
                    cart.isAddedGiftPackaging()
            );
            cartProducts.add(cartProduct);
        }

        String vat = formatter.getFormattedPrice(cart.getTotal() * 0.15);
        String shipping = cart.getTotal() > 5500 ? "FREE" : "R350";
        double totalDiscount = cart.getCartItemList().stream()
                .mapToDouble(item -> {
                    ProductPrice price = item.getProductPrice();
                    if (price.isOnDiscount()) {
                        double regularTotal = price.getBasePrice() * item.getQuantity();
                        double discountedTotal = price.getDiscountAmount() * item.getQuantity();
                        return regularTotal - discountedTotal;
                    }
                    return 0.0;
                })
                .sum();

        String formattedDiscount = formatter.getFormattedPrice(totalDiscount);

        CartProductsContainer cartProductsContainer = new CartProductsContainer(
                cartProducts,
                formatter.getFormattedPrice(cart.getTotal()),
                vat,
                shipping,
                formattedDiscount
        );

        return ResponseEntity.ok(cartProductsContainer);
    }

    public ResponseEntity<?> removeItem(Long customerId, Long productPriceId) {

        Customer customer = findCustomer(customerId);

        Cart cart = findCustomerCart(customer, CART_STATUS.ACTIVE)
                .orElseThrow(() -> new RuntimeException("Active Cart Does not Exist for customer with id: " + customerId));


        CartItem cartItem = cart.getCartItemList().stream()
                        .filter(ci -> ci.getProductPrice().getId().equals(productPriceId))
                                .findFirst()
                                        .orElseThrow(() -> new RuntimeException("Product price with ID " + productPriceId + " Does not exist" ));


        cart.getCartItemList().remove(cartItem);

        // Calculate new cart total, using sale price if available
        double newCartTotal = cart.getCartItemList().stream()
                .mapToDouble(item -> {
                    ProductPrice itemProductPrice = item.getProductPrice();
                    double itemPrice;

                    // Check if the item is on sale
                    if (itemProductPrice.isOnDiscount())
                        itemPrice = itemProductPrice.getDiscountAmount();
                    else
                        itemPrice = itemProductPrice.getBasePrice();  // Use regular price


                    return itemPrice * item.getQuantity();
                })
                .sum();

        cart.setTotal(newCartTotal);
        this.cartRepo.save(cart);


        return ResponseEntity.ok(new CartUpdateInformation(
                formatter.getFormattedPrice(cart.getTotal()),
                null,
                cartItem.getId()
        )); //return the id for updates
    }

    public ResponseEntity<?> addGiftPackaging(Long customerId, Double amount) {

        Customer customer = findCustomer(customerId);
        Cart cart = this.findCustomerCart(customer, CART_STATUS.ACTIVE)
                .orElseThrow(() -> new RuntimeException("No Active Cart Found"));

        cart.setAddedGiftPackaging(true);
        cart.setTotal(cart.getTotal() + amount);
        this.cartRepo.save(cart);

        String formattedTotal = formatter.getFormattedPrice(cart.getTotal());
        return ResponseEntity.ok(new GiftPackagingInfo(
                cart.isAddedGiftPackaging(),
                formattedTotal));
    }



    public ResponseEntity<?> getCustomerAddresses(Long customerId) {

        Customer customer = findCustomer(customerId);

        List<AddressDTO> addressDTOS = this.addressMapper.toAddressesToSend(customer.getAddressList());

        return ResponseEntity.ok(addressDTOS);
    }


    public ResponseEntity<?> removeGiftPackaging(Long customerId) {

        Customer customer = findCustomer(customerId);
        Cart cart = this.findCustomerCart(customer, CART_STATUS.ACTIVE)
                .orElseThrow(() -> new RuntimeException("No Active Cart Found"));

        if(!cart.isAddedGiftPackaging())
            return ResponseEntity.badRequest().body("En Error Occurred");

        cart.setAddedGiftPackaging(false);
        cart.setTotal(cart.getTotal() - 180);
        this.cartRepo.save(cart);

        String formattedTotal = formatter.getFormattedPrice(cart.getTotal());
        return ResponseEntity.ok(formattedTotal);
    }

    public ResponseEntity<?> cartTestimonials(List<Long> productsIds, Long customerId) {

        Customer customer = findCustomer(customerId); // customer to filter with
        List<ProductPrice> productPrices = this.productPriceRepo.findAllById(productsIds);
        Set<Customer> customerSet = new HashSet<>();
        List<CartTestimonial> cartTestimonials = new LinkedList<>();

        for(ProductPrice productPrice: productPrices) {

            List<Review> productVariantReviews = new ArrayList<>(this.reviewRepo.findTop10ByProductAndMaterialBoughtOrderByRatingDesc
                            (productPrice.getProduct(), productPrice.getMaterial()).stream()
                    .filter(review -> customerSet.add(review.getCustomer()))
                    .filter(review -> !review.getCustomer().equals(customer))
                    .toList());

            Collections.shuffle(productVariantReviews);
            for(Review review: productVariantReviews) {

                if(review.getRating() < 4 )
                    continue;
                CartTestimonial cartTestimonial = cartTestimonialMapper.toCartTestimonial(review, productPrice);
                cartTestimonials.add(cartTestimonial);
            }
        }

        return ResponseEntity.ok(cartTestimonials);
    }

    private ResponseEntity<?> addToNewCart(Customer customer, CartItemToAdd cartItemToAdd) {

        return this.productPriceRepo
            .findById(cartItemToAdd.getProductPriceId())
            .map(productPrice -> {

                double total = 0.0;
                if(productPrice.isOnDiscount()) //if the product is on discount use the discount amount
                    total = productPrice.getDiscountAmount() * cartItemToAdd.getQuantity();
                else
                    total = productPrice.getBasePrice() * cartItemToAdd.getQuantity();


                Cart newCart = new Cart(total, customer);
                CartItem cartItem = new CartItem(cartItemToAdd.getQuantity(), productPrice, total, newCart);

                newCart.getCartItemList().add(cartItem);
                Cart savedCart = this.cartRepo.save(newCart); //save the cart item
                return ResponseEntity.ok("Item Added " + cartItem.getSubTotal());

            }).orElse(ResponseEntity.badRequest().body("Product Price Does not Exist"));

    }

    private ResponseEntity<?> addToExistingCart(Customer customer, Cart cart, CartItemToAdd cartItemToAdd) {
        return productPriceRepo.findById(cartItemToAdd.getProductPriceId())
                .map(productPrice -> {
                    // find if the item already exists
                    Optional<CartItem> existingItemOpt = cart.getCartItemList().stream()
                            .filter(item -> item.getProductPrice().equals(productPrice))
                            .findFirst();

                    if (existingItemOpt.isPresent()) {
                        CartItem existingItem = existingItemOpt.get();
                        if (cartItemToAdd.getQuantity() <= 0)
                            // remove item
                            cart.getCartItemList().remove(existingItem);
                        else
                            // update quantity (absolute, not additive)
                            existingItem.setQuantity(cartItemToAdd.getQuantity());

                    } else {
                        if (cartItemToAdd.getQuantity() > 0) {
                            // add new item
                            final CartItem newItem = getCartItem(cart, cartItemToAdd, productPrice);
                            cart.getCartItemList().add(newItem);
                        }
                    }

                    // recalc total based on sale or regular price
                    BigDecimal total = cart.getCartItemList().stream()
                            .map(item -> {
                                ProductPrice price = item.getProductPrice();
                                BigDecimal unitPrice;
                                if(price.isOnDiscount())
                                    unitPrice = BigDecimal.valueOf(price.getDiscountAmount());
                                else
                                    unitPrice = BigDecimal.valueOf(price.getBasePrice());
                                return unitPrice.multiply(BigDecimal.valueOf(item.getQuantity()));
                            })
                            .reduce(BigDecimal.ZERO, BigDecimal::add);

                    cart.setTotal(total.doubleValue());

                    cartRepo.save(cart);

                    String formattedPrice = formatter.getFormattedPrice(cart.getTotal());
                    Double price = productPrice.isOnDiscount() ?  productPrice.getDiscountAmount() : productPrice.getBasePrice();
                    String formattedProductPrice = formatter.getFormattedPrice(price);
                    return ResponseEntity.ok(new CartUpdateInformation(formattedPrice,formattedProductPrice,
                            productPrice.getId())
                    );
                })
                .orElse(ResponseEntity.badRequest().body(new CartUpdateInformation(null, null, null)));
    }

    private static CartItem getCartItem(Cart cart, CartItemToAdd cartItemToAdd, ProductPrice productPrice) {
        double total = 0.0;
        if(productPrice.isOnDiscount()) //if the product is on discount use the discount amount
            total = productPrice.getDiscountAmount() * cartItemToAdd.getQuantity();
        else
            total = productPrice.getBasePrice() * cartItemToAdd.getQuantity();

        CartItem newItem = new CartItem();
        newItem.setCart(cart);
        newItem.setProductPrice(productPrice);
        newItem.setQuantity(cartItemToAdd.getQuantity());
        newItem.setSubTotal(total);
        return newItem;
    }

}
