package com.Ecommerce.demo.DTO.Admin.SaleItems;

import lombok.Data;
import lombok.RequiredArgsConstructor;

import java.util.LinkedList;
import java.util.List;

@Data
@RequiredArgsConstructor
public final class SalesManagementProductsPage {

    private List<SaleManagementProduct> products = new LinkedList<>();
    private final Long totalCount;
    private final int page;
    private final int limit;
}
