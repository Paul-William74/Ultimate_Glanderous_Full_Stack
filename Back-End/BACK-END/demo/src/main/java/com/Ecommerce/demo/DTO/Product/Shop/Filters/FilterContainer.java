package com.Ecommerce.demo.DTO.Product.Shop.Filters;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.LinkedList;
import java.util.List;

@Data
@NoArgsConstructor
public final class FilterContainer {

    private final List<BaseFilter> categories = new LinkedList<>();
    private final List<BaseFilter> materials = new LinkedList<>();
    private final List<PriceRange> priceRanges = new LinkedList<>();
    private final List<BaseFilter> gemstones = new LinkedList<>();
}
