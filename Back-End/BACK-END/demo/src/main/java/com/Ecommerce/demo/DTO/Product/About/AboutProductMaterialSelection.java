package com.Ecommerce.demo.DTO.Product.About;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public final class AboutProductMaterialSelection {

    private Long id;
    private String name;
    private String colorKey;
    private String price;
    private String image;


    private String discountPrice;
    private boolean isOnSale;
    private String discountPercentage;

}
