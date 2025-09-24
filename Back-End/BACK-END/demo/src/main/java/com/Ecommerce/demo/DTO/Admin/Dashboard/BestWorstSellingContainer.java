package com.Ecommerce.demo.DTO.Admin.Dashboard;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.LinkedList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public final class BestWorstSellingContainer {

    List<BestWorstSellingItemDTO> bestSellingItems = new LinkedList<>();

    List<BestWorstSellingItemDTO> leastSellingItems = new LinkedList<>();
}
