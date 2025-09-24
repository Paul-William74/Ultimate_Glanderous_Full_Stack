package com.Ecommerce.demo.Controller.Admin.OrdersPage;



import com.Ecommerce.demo.Service.User.Admin.Orders.OrdersService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/admins")
public class OrdersController {

    private final OrdersService ordersService;

    @GetMapping("/get-all-invoices")
    public ResponseEntity<?> getCustomerOrders() {
        return ordersService.getCustomerAllOrders();
    }

    @GetMapping("/get-top-3-best-products")
    public ResponseEntity<?> getTop3BestFromJewelleryPieces(
            @RequestParam(required = false) final Double profitMargin,
            @RequestParam(required = false) final Double popularityMargin
    ) {
        return ordersService.getTop3BestPerforming(profitMargin, popularityMargin);
    }

    @GetMapping("/ordered-materials")
    public ResponseEntity<List<String>> getOrderedMaterials() {
        return ordersService.getOrderedMaterials();
    }


}
