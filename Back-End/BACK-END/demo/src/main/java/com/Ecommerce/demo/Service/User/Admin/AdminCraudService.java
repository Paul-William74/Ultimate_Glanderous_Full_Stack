package com.Ecommerce.demo.Service.User.Admin;


import com.Ecommerce.demo.DTO.Admin.ProducttManagement.Reading.AdminProduct;
import com.Ecommerce.demo.DTO.Admin.ProducttManagement.Reading.AdminProductImage;
import com.Ecommerce.demo.DTO.Admin.ProducttManagement.Reading.AdminProductPrice;
import com.Ecommerce.demo.DTO.Admin.ProducttManagement.Updating.AdminProductBasics;
import com.Ecommerce.demo.DTO.Product.Admin.AdminProductPriceRequest;
import com.Ecommerce.demo.Mapper.Admin.AdminProductsMapper;
import com.Ecommerce.demo.Model.Invoice.Invoice;
import com.Ecommerce.demo.Model.Product.GEMSTONE;
import com.Ecommerce.demo.Model.Product.IMAGE_TYPE;
import com.Ecommerce.demo.Model.Product.JEWELERY_TYPE;
import com.Ecommerce.demo.Model.Product.MATERIAL;
import com.Ecommerce.demo.Repository.Invoice.InvoiceRepo;
import com.Ecommerce.demo.Service.BaseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminCraudService extends BaseService {

    private final InvoiceRepo invoiceRepo;
    private final ProductBasedCraud productBasedCraud;
    private final AdminProductsMapper adminProductsMapper;

    public ResponseEntity<?> deleteProduct(Long product_id) {
        return productBasedCraud.deleteProduct(product_id);
    }

    public ResponseEntity<?> bringBackProduct(Long product_id) {
        return productBasedCraud.bringBackProduct(product_id);
    }

    public ResponseEntity<?> addEditImagePrice(List<AdminProductImage> productImages) {
        return productBasedCraud.editAddProductImages(productImages);
    }

    public ResponseEntity<?> deleteProductImage(Long productImageId) {
        return this.productBasedCraud.removeProductImage(productImageId);
    }

    public ResponseEntity<?> deleteProductPrice(Long product_price_id) {
        return productBasedCraud.deleteProductPrice(product_price_id);
    }

    public ResponseEntity<?> editProductPriceVariant(Long productPrice_Id, AdminProductPriceRequest adminProductPrice) {
        return this.productBasedCraud.editProductPriceVariant(productPrice_Id, adminProductPrice);
    }

    public ResponseEntity<?> addEditProductPrice(List<AdminProductPrice> productPrices) {
        return productBasedCraud.editAddProductPrices(productPrices);
    }

    public ResponseEntity<?> editProductBasics(Long productId, AdminProductBasics productBasics) {
        return  productBasedCraud.editProduct(productId, productBasics);
    }

    //---reading methods---//

    public ResponseEntity<List<String>> getJewelleryTypes() {
        List<String> types = Arrays.stream(JEWELERY_TYPE.values())
                .map(JEWELERY_TYPE::getType)
                .toList();
        return ResponseEntity.ok(types);
    }

    public ResponseEntity<List<String>> getMaterials() {
        List<String> materials = Arrays.stream(MATERIAL.values())
                .map(MATERIAL::getLabel)
                .toList();
        return ResponseEntity.ok(materials);
    }

    public ResponseEntity<List<String>>getImageTypes() {
        List<String> imageTypes = Arrays.stream(IMAGE_TYPE.values())
                .map(IMAGE_TYPE::getLabel)
                .toList();
        return ResponseEntity.ok(imageTypes);
    }

    public ResponseEntity<List<String>> getGemstones() {

        List<String> gemstones = Arrays.stream(GEMSTONE.values())
                .map(GEMSTONE::getLabel)
                .toList();

        return ResponseEntity.ok(gemstones);
    }

    public ResponseEntity<?> getAllProducts() {
        List<AdminProduct> adminProducts = adminProductsMapper.toAdminProducts(productsRepo.findAll())
                .stream()
                .sorted((a, b) -> {
                    boolean aHasImage = a.getProductImages() != null && !a.getProductImages().isEmpty()
                            && a.getProductImages().get(0).getImgUrl() != null;
                    boolean bHasImage = b.getProductImages() != null && !b.getProductImages().isEmpty()
                            && b.getProductImages().get(0).getImgUrl() != null;
                    return Boolean.compare(!aHasImage, !bHasImage);
                })
                .toList();
        return ResponseEntity.ok(adminProducts);
    }



    public List<Invoice> getBestSellingItems(LocalDateTime startDate, LocalDateTime endDate) {
        return invoiceRepo.findInvoicesFromThisMonth(startDate, endDate);
    }
}
