package com.Ecommerce.demo.DTO.Product.About;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public final class AboutProduct {

    private String name; //name of the jewelry
    private String description; //description of the jewelry
    private String imgSrc;

    private Map<String, List<String>> materialImages = new LinkedHashMap<>(); // the materials used to make the product
    private Map<String, MaterialPrice> materialAndPrice = new LinkedHashMap<>(); //material and its price
    private List<String> gemStones = new LinkedList<>(); // the gemstones used in the product

    private double totalRating = 0.0; // the total rating of the product

    private List<AboutProductImage> slides = new LinkedList<>();
    private List<AboutProductMaterialSelection> materialSelectionList = new LinkedList<>();

}
