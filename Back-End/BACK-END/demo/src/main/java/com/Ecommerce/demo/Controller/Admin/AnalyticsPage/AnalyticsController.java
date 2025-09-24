package com.Ecommerce.demo.Controller.Admin.AnalyticsPage;


import com.Ecommerce.demo.Service.User.Admin.Analytics.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/get-sales-by-categories")
    public ResponseEntity<?> getSalesByCategories(@RequestParam("timeStamp") final String timeStamp) {
        return analyticsService.getSalesByCategory(timeStamp);
    }

    @GetMapping("/get-sales-by-materials")
    public ResponseEntity<?> getSalesByMaterials(@RequestParam("timeStamp") final String timeStamp) {
        return analyticsService.getSalesByMaterial(timeStamp);
    }

    @GetMapping("/get-performance-overview")
    public ResponseEntity<?> getPerformanceData(
            @RequestParam("timeStamp") final String timeStamp,
            @RequestParam("metric") final String metric) {
        return analyticsService.getPerformanceOverview(timeStamp, metric);
    }

    @GetMapping("/get-sales-performance-overview")
    public ResponseEntity<?> getSalesPerformanceOverview() {
        return analyticsService.getSalesPerformanceOverview();
    }


    @GetMapping("/get-overview")
    public ResponseEntity<?> getOrdersOverview(@RequestParam("timeStamp") final String timeStamp,
                                               @RequestParam("overviewType") final String overviewType) {
        return analyticsService.getOverview(timeStamp, overviewType);
    }


    @GetMapping("/get-top-sale-products")
    public ResponseEntity<?> getTopSaleProducts() {
        return analyticsService.getCurrentTopSaleProducts();
    }


}
