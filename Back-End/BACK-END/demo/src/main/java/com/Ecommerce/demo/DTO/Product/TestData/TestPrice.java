package com.Ecommerce.demo.DTO.Product.TestData;


import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public final class TestPrice {

    @NotBlank(message = "material filed Is Empty")
    private String material;

    @NotNull(message = "base Price field Is Empty")
    private double basePrice;
}
