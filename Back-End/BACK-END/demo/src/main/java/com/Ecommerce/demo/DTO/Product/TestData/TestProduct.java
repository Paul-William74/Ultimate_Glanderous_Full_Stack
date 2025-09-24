package com.Ecommerce.demo.DTO.Product.TestData;


import com.Ecommerce.demo.DTO.Register.Product.ProductPriceRegisterDTO;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.LinkedList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public final class TestProduct {

    @NotBlank(message = "Product Name is Empty")
    private String name;

    @NotBlank(message = "Product Description is Empty")
    private String description;

    @NotBlank(message = "Jewellery Type Is Empty")
    private String jeweleryType;

    private List<String> gemStones = new LinkedList<>();


    private List<TestPrice> priceTestData = new LinkedList<>();


    private List<TestImage> testImages = new LinkedList<>();
}
