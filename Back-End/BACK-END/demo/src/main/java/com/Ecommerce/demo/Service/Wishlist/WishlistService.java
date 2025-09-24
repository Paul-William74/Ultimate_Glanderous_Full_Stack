package com.Ecommerce.demo.Service.Wishlist;


import com.Ecommerce.demo.DTO.Wishlist.WishlistEntry;
import com.Ecommerce.demo.Mapper.WIshlistMapper.WishlistMapper;
import com.Ecommerce.demo.Model.Product.ProductPrice;
import com.Ecommerce.demo.Model.User.Customer;
import com.Ecommerce.demo.Model.Wishlist.Wishlist;
import com.Ecommerce.demo.Repository.Product.ProductPriceRepo;
import com.Ecommerce.demo.Repository.Wishlist.WishlistRepo;
import com.Ecommerce.demo.Service.BaseService;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class WishlistService extends BaseService {

    private final WishlistRepo wishlistRepo;
    private final ProductPriceRepo productPriceRepo;
    private final WishlistMapper wishlistMapper;

    public ResponseEntity<?> addToWishlist(Long customerId, Long productPriceId) {


        Customer customer = findCustomer(customerId);
        ProductPrice productPrice = productPriceRepo.findById(productPriceId)
                .orElseThrow(() -> new RuntimeException(STR."Product Price does not Exist with Id: \{productPriceId}"));

        Wishlist wishlist = new Wishlist(null,
            productPrice,
            customer
        );


        try {

            Wishlist savedEntry = this.wishlistRepo.save(wishlist); //save the wishlist entry
            WishlistEntry wishlistEntry = this.wishlistMapper.toWishlistEntry(savedEntry);

            return ResponseEntity.ok(wishlistEntry);
        }catch (DataIntegrityViolationException ex) { //in the case of a duplicate
            return new ResponseEntity<>("Already Added", HttpStatus.CONFLICT);
        }
    }

    public ResponseEntity<?> removeFromWishlist(Long wishlistEntryId) {


        Wishlist wishlist = this.wishlistRepo.findById(wishlistEntryId)
                .orElseThrow(() -> new RuntimeException(STR."Wishlist Entry with id: \{wishlistEntryId} Does Not Exist"));

        Long wishlistEntry_Id = wishlist.getId();
        this.wishlistRepo.delete(wishlist); //remove it from the database

        return ResponseEntity.ok(wishlistEntry_Id); //return the wishlist id for removal
    }

    public ResponseEntity<?> getCustomerWishlist(Long customerId) {

        Customer customer = findCustomer(customerId);

        List<Wishlist> customerWishlistItems =  customer.getWishlistsEntries();
        List<WishlistEntry> dtos = this.wishlistMapper.toWishlistEntries(customerWishlistItems);

        return ResponseEntity.ok(dtos);
    }

}
