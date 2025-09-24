package com.Ecommerce.demo.DTO.Admin.ProducttManagement.Creating;


import com.Ecommerce.demo.DTO.Admin.ProducttManagement.Reading.AdminProductImage;
import com.Ecommerce.demo.DTO.Admin.ProducttManagement.Reading.AdminProductPrice;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDate;
import java.util.List;

@Data
@AllArgsConstructor
public final class AdminCreateProduct {

    private String name;
    private String description;
    private String jeweleryType;
    private boolean isActive;
    private LocalDate createdAt;
    private List<String> gemStones;
    private List<AdminProductImage> productImages;
    private List<AdminProductPrice> materials;
}
