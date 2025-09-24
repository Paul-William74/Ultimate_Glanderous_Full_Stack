package com.Ecommerce.demo.Service.User.Admin;


import com.Ecommerce.demo.DTO.Admin.ProducttManagement.Creating.AdminCreateProduct;
import com.Ecommerce.demo.DTO.Admin.ProducttManagement.Reading.AdminProductImage;
import com.Ecommerce.demo.DTO.Admin.ProducttManagement.Reading.AdminProductPrice;
import com.Ecommerce.demo.DTO.Admin.ProducttManagement.Updating.AdminProductBasics;
import com.Ecommerce.demo.DTO.Product.Admin.AdminProductPriceRequest;
import com.Ecommerce.demo.Exception.Enum.GemStoneDoesNotExistException;
import com.Ecommerce.demo.Exception.Enum.JewelleryTyeDoesNotExistException;
import com.Ecommerce.demo.Mapper.ProductMapper.ProductPriceMapper;
import com.Ecommerce.demo.Model.Product.*;
import com.Ecommerce.demo.Repository.Product.ProductImageRepo;
import com.Ecommerce.demo.Repository.Product.ProductPriceRepo;
import com.Ecommerce.demo.Service.BaseService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;

import java.util.HashSet;
import java.util.List;
import java.util.Objects;
import java.util.Set;

import static java.util.stream.Collectors.toList;

@Component
@RequiredArgsConstructor
public class ProductBasedCraud extends BaseService {

    private final ProductPriceRepo productPriceRepo;
    private final ProductPriceMapper productPriceMapper;
    private final ProductImageRepo productImageRepo;

    public ResponseEntity<?> deleteProduct(Long product_id) {

        Product product = findProduct(product_id);
        if(product.isActive())
            product.setActive(false); //set the is-active to false
        else
            return ResponseEntity.badRequest().body("An Error Occurred");

        this.productsRepo.save(product); //save the changes
        return ResponseEntity.ok(product_id);//return the id of the product to remove
    }

    public ResponseEntity<?> bringBackProduct(Long productId) {

        Product product = findProduct(productId);

        if(!product.isActive())
            product.setActive(true); //set the is-active to false
        else
            return ResponseEntity.badRequest().body("An Error Occurred");

        this.productsRepo.save(product); //save the changes
        return ResponseEntity.ok("An entity of that product");//return the id of the product to remove

    }

    public ResponseEntity<?> removeProductImage(Long productImageId) {

        System.err.println("im gonna try");
        ProductImage productImage = productImageRepo.findById(productImageId)
                .orElseThrow(() -> new RuntimeException(""));


        System.err.println("GOINGGGGGGGGGGGGGGGGGGGGGGGG ");
        productImageRepo.delete(productImage);

        return  ResponseEntity.ok(productImageId);
    }


    //---edit methods---//
    public ResponseEntity<?> editProduct(Long productId, AdminProductBasics productBasics) {

        Product product = findProduct(productId);

        System.err.println("HERES THE JSON:  " + productBasics);

        if(!Objects.equals(product.getName(), productBasics.getName()))
            product.setName(productBasics.getName());

        try {
            if (!product.getJeweleryType().getType().equalsIgnoreCase(productBasics.getJewelleryType()))
                product.setJeweleryType(JEWELERY_TYPE.getJewelleryTypeFromLabel(productBasics.getJewelleryType()));

        }catch (JewelleryTyeDoesNotExistException ex) {
            return ResponseEntity.badRequest().body(STR."Jewelery Type: \{productBasics.getJewelleryType()} is Invalid");
        }

        if(!product.getDescription().equalsIgnoreCase(productBasics.getDescription()))
            product.setDescription(productBasics.getDescription());


        Set<GEMSTONE> newGemstones = new HashSet<>();
        for (String name : productBasics.getGemStones()) {
            try {
                newGemstones.add(GEMSTONE.getGemStoneFromLabel(name));
            } catch (GemStoneDoesNotExistException ex) {
                return ResponseEntity.badRequest().body(STR."Gemstone: \{name} Does not exist");
            }
        }

        if (!product.getGemStones().equals(newGemstones)) {
            Set<GEMSTONE> toAdd = new HashSet<>(newGemstones);
            toAdd.removeAll(product.getGemStones());

            Set<GEMSTONE> toRemove = new HashSet<>(product.getGemStones());
            toRemove.removeAll(newGemstones);

            product.getGemStones().addAll(toAdd);
            product.getGemStones().removeAll(toRemove);
        }


        this.productsRepo.save(product);
        return ResponseEntity.ok(product.getId());

    }

    public ResponseEntity<?> deleteProductPrice(Long product_price_id) {

        ProductPrice productPrice = productPriceRepo.findById(product_price_id)
                .orElseThrow(() -> new IllegalArgumentException("product price does not exist"));

        productPrice.setActive(!productPrice.isActive());


        System.err.println("I made" + productPrice.getProduct().getName() + " in " + productPrice.getMaterial() + " " + productPrice.isActive());
        this.productPriceRepo.save(productPrice);
        return ResponseEntity.ok(product_price_id);
    }

    public ResponseEntity<?> editAddProductPrices(List<AdminProductPrice> productPrices) {
        if (productPrices == null || productPrices.isEmpty()) {
            return ResponseEntity.badRequest().body("No product prices provided");
        }

        try {
            List<Long> savedIds = productPrices.stream().map(ppDTO -> {
                ProductPrice entity;

                // Case 1: DTO has an ID → try to fetch existing entity
                if (ppDTO.getId() != null) {
                    entity = productPriceRepo.findById(ppDTO.getId()).orElse(null);

                    if (entity != null) {
                        // Update fields
                        entity.setBasePrice(ppDTO.getBasePriceValue());
                        entity.setMaterial(MATERIAL.getMaterialFromLabel(ppDTO.getMaterial()));
                        entity.setActive(ppDTO.isActive());
                    } else {
                        // If ID doesn’t exist in DB, treat as new

                        Product product = findProduct(ppDTO.getProductId());
                        entity = ProductPrice.builder()
                                .basePrice(ppDTO.getBasePriceValue())
                                .material(MATERIAL.getMaterialFromLabel(ppDTO.getMaterial()))
                                .isActive(ppDTO.isActive())
                                .discountAmount(0.0)
                                .product(product)
                                .discountPercentage(0.0)
                                .onDiscount(false)
                                .build();
                    }
                } else {
                    // Case 2: No ID → always new entity

                    Product product = findProduct(ppDTO.getProductId());
                    entity = ProductPrice.builder()
                            .basePrice(ppDTO.getBasePriceValue())
                            .material(MATERIAL.getMaterialFromLabel(ppDTO.getMaterial()))
                            .isActive(ppDTO.isActive())
                            .discountAmount(0.0)
                            .discountPercentage(0.0)
                            .product(product)
                            .onDiscount(false)
                            .build();
                }

                return productPriceRepo.save(entity).getId();
            }).toList();

            return ResponseEntity.ok(savedIds);

        } catch (Exception ex) {
            return ResponseEntity.badRequest().body("Error while adding/updating product prices: " + ex.getMessage());
        }
    }


    public ResponseEntity<?> editAddProductImages(List<AdminProductImage> productImages) {
        if (productImages == null || productImages.isEmpty()) {
            return ResponseEntity.badRequest().body("No product images provided");
        }

        try {
            List<Long> savedIds = productImages.stream().map(imgDTO -> {
                ProductImage entity;

                // Case 1: Update existing image if ID is provided
                if (imgDTO.getId() != null) {
                    entity = productImageRepo.findById(imgDTO.getId()).orElse(null);

                    if (entity != null) {
                        entity.setImageType(IMAGE_TYPE.fromLabel(imgDTO.getImageType()));
                        entity.setImgUrl(imgDTO.getImgUrl());
                        entity.setMaterial(MATERIAL.getMaterialFromLabel(imgDTO.getMaterial()));
                    } else {
                        // Treat invalid ID as new image
                        Product product = findProduct(imgDTO.getProductId());
                        entity = ProductImage.builder()
                                .imageType(IMAGE_TYPE.fromLabel(imgDTO.getImageType()))
                                .imgUrl(imgDTO.getImgUrl())
                                .material(MATERIAL.getMaterialFromLabel(imgDTO.getMaterial()))
                                .product(product)
                                .build();
                    }
                } else {
                    // Case 2: Always new image
                    Product product = findProduct(imgDTO.getProductId());
                    entity = ProductImage.builder()
                            .imageType(IMAGE_TYPE.fromLabel(imgDTO.getImageType()))
                            .imgUrl(imgDTO.getImgUrl())
                            .material(MATERIAL.getMaterialFromLabel(imgDTO.getMaterial()))
                            .product(product)
                            .build();
                }

                return productImageRepo.save(entity).getId();
            }).toList();

            return ResponseEntity.ok(savedIds);

        } catch (Exception ex) {
            return ResponseEntity.badRequest().body("Error while adding/updating product images: " + ex.getMessage());
        }
    }



    @Transactional
    public ResponseEntity<?> addProduct(AdminCreateProduct adminCreateProduct) {
        if (adminCreateProduct == null) {
            return ResponseEntity.badRequest().body("Product data is missing");
        }

        try {
            // --- Step 1: Create Product ---
            Product product = Product.builder()
                    .name(adminCreateProduct.getName())
                    .description(adminCreateProduct.getDescription())
                    .jeweleryType(JEWELERY_TYPE.getJewelleryTypeFromLabel(adminCreateProduct.getJeweleryType()))
                    .isActive(true)
                    .build();

            // Handle gemstones
            Set<GEMSTONE> gemstones = new HashSet<>();
            for (String stone : adminCreateProduct.getGemStones())
                try {
                    gemstones.add(GEMSTONE.getGemStoneFromLabel(stone));
                } catch (GemStoneDoesNotExistException ex) {
                    return ResponseEntity.badRequest().body("Invalid gemstone: " + stone);
                }

            product.setGemStones(gemstones);


            Product savedProduct = this.productsRepo.save(product);


            if (adminCreateProduct.getMaterials()!= null && !adminCreateProduct.getMaterials().isEmpty()) {
                for (AdminProductPrice priceDTO : adminCreateProduct.getMaterials()) {
                    ProductPrice price = ProductPrice.builder()
                            .basePrice(priceDTO.getBasePriceValue())
                            .material(MATERIAL.getMaterialFromLabel(priceDTO.getMaterial()))
                            .isActive(priceDTO.isActive())
                            .discountAmount(0.0)
                            .discountPercentage(0.0)
                            .onDiscount(false)
                            .product(savedProduct)
                            .build();

                    productPriceRepo.save(price);
                }
            }


            if (adminCreateProduct.getProductImages() != null && !adminCreateProduct.getProductImages().isEmpty()) {
                for (AdminProductImage imageDTO : adminCreateProduct.getProductImages()) {
                    ProductImage image = ProductImage.builder()
                            .imageType(IMAGE_TYPE.fromLabel(imageDTO.getImageType()))
                            .imgUrl(imageDTO.getImgUrl())
                            .material(MATERIAL.getMaterialFromLabel(imageDTO.getMaterial()))
                            .product(savedProduct)
                            .build();

                    productImageRepo.save(image);
                }
            }

            return ResponseEntity.ok(savedProduct.getId());

        } catch (JewelleryTyeDoesNotExistException ex) {
            return ResponseEntity.badRequest().body("Invalid jewellery type: " + adminCreateProduct.getJeweleryType());
        } catch (Exception ex) {
            return ResponseEntity.badRequest().body("Error while creating product: " + ex.getMessage());
        }
    }





    public ResponseEntity<?> editProductPriceVariant(Long productPrice_id, AdminProductPriceRequest adminProductPriceRequest) {
        return this.productPriceRepo.findById(productPrice_id)
                .map(productPrice -> {

                    int count = 0;
                    if(!Objects.equals(adminProductPriceRequest.getPrice(), productPrice.getBasePrice())) {
                        productPrice.setBasePrice(adminProductPriceRequest.getPrice()); //set the price
                        count++;
                    }
                    if(!Objects.equals(adminProductPriceRequest.getDiscountPrice(), productPrice.getDiscountAmount())) {
                        productPrice.setDiscountAmount(adminProductPriceRequest.getDiscountPrice()); //set the discount amount
                        count++;
                    }
                    if(!Objects.equals(adminProductPriceRequest.getDiscountPercentage(), productPrice.getDiscountPercentage())) {
                        productPrice.setDiscountPercentage(adminProductPriceRequest.getDiscountPercentage()); //set the discount percentage
                        count++;
                    }
                    if(!productPrice.getMaterial().getLabel().equals(adminProductPriceRequest.getMaterial())) {
                        productPrice.setMaterial(MATERIAL.getMaterialFromLabel(adminProductPriceRequest.getMaterial())); //set the material
                        count++;
                    }
                    if(count> 1) { //if any changes occurred save them
                        ProductPrice editedPrice = this.productPriceRepo.save(productPrice); //save the changes

                        return ResponseEntity.ok(editedPrice.getId());
                    }
                    return ResponseEntity.badRequest().body("An Error Occurred");
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    public ResponseEntity<?> deleteProductPriceVariant(Long productPrice_id) {
        return productPriceRepo.findById(productPrice_id)
                .map(productPrice -> {
                    if(productPrice.isActive()) {
                        productPrice.setActive(false);
                        this.productPriceRepo.save(productPrice);
                        return ResponseEntity.ok(productPrice_id);
                    }else
                        return ResponseEntity.badRequest().body("An Error Occurred");

                })
                .orElseGet(() ->ResponseEntity.notFound().build());
    }

}
