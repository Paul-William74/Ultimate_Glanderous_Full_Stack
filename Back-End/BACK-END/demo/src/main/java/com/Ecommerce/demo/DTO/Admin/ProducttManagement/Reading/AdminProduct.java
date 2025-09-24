package com.Ecommerce.demo.DTO.Admin.ProducttManagement.Reading;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public final class AdminProduct {
    private Long id;
    private String name;
    private String description;
    private String jeweleryType;
    private boolean isActive;
    private LocalDate createdAt;
    private List<String> gemStones;
    private List<AdminProductImage> productImages;
    private List<AdminProductPrice> materials;
}