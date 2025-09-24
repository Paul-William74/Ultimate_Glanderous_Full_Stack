package com.Ecommerce.demo.DTO.Product.Shop.Filters;


import lombok.Data;
import lombok.EqualsAndHashCode;


@EqualsAndHashCode(callSuper = true)
@Data
public final class PriceRange extends BaseFilter {
    private String label;

    public PriceRange(String value, Integer count, String label) {
        super(value, count);
        this.label = label;
    }
}
