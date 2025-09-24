package com.Ecommerce.demo.DTO.Register;


import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public final class ReviewTestData {

    @NotBlank(message = "Header is required")
    @Size(max = 100, message = "Header cannot exceed 100 characters")
    private String header;

    @NotBlank(message = "Review text is required")
    @Size(max = 1000, message = "Review text cannot exceed 1000 characters")
    private String text;

    @NotBlank(message = "Material is required")
    @Size(max = 50, message = "Material cannot exceed 50 characters")
    private String material;

    @NotNull(message = "Rating is required")
    @DecimalMin(value = "0.0", message = "Rating must be at least 0.0")
    @DecimalMax(value = "5.0", message = "Rating must be at most 5.0")
    private Double rating;

    @NotNull(message = "ProductId")
    private Long productID;
}