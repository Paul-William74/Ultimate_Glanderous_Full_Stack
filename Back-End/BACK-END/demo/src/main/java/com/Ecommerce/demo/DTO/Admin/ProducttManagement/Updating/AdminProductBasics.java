package com.Ecommerce.demo.DTO.Admin.ProducttManagement.Updating;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.LinkedList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public final class AdminProductBasics {

    private String name;
    private String description;
    private boolean active;
    private String jewelleryType;

    private List<String> gemStones = new LinkedList<>();

}
