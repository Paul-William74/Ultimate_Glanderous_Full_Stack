package com.Ecommerce.demo.DTO.Product.Shop.Filters;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class BaseFilter {

    protected String value;
    protected Integer count;
}
