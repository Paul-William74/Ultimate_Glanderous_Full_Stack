package com.Ecommerce.demo.DTO.Product.TestData;


import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public final class TestImage {


    @NotBlank(message = "image url cannot be empty")
    private String imgUrl;

    @NotBlank(message = "Material Field Needs To Be Filled")
    private String material;

    @NotBlank(message = "Image Type Field Needs To Be Filled")
    private String imageType;

    @NotNull(message = "Product Id Field Needs To Be Filled")
    private Long productId;
}
