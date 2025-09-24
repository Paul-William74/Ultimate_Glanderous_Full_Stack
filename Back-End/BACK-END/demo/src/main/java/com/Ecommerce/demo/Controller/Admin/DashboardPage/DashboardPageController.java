package com.Ecommerce.demo.Controller.Admin.DashboardPage;


import com.Ecommerce.demo.Service.User.Admin.Dashboard.DashboardPageService;
import lombok.RequiredArgsConstructor;
import org.apache.coyote.Response;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.time.LocalTime;

@RequestMapping("/dashboards")
@RequiredArgsConstructor
@RestController
public class DashboardPageController {

    private final DashboardPageService dashboardPageService;

    @GetMapping("/get-recent-reviews")
    public ResponseEntity<?> recentReviews() {
        return dashboardPageService.getRecentReviews();
    }





    @GetMapping("/best-sellers/balanced")
    public ResponseEntity<?> getBalancedBestSellers(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) final LocalDateTime since,
            @RequestParam(defaultValue = "10") final int limit) {

        return dashboardPageService.getBalancedBestSellers(LocalTime.from(since), limit);
    }


    @GetMapping("/worst-sellers/balanced")
    public ResponseEntity<?> getWorstSellers(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) final LocalDateTime since,
            @RequestParam(defaultValue = "10") final int limit
    ) {
        return dashboardPageService.getWorstSellers(LocalTime.from(since), limit);
    }

    @GetMapping("/get-cards-With-Filter")
    public ResponseEntity<?> getCards(@RequestParam(required = false) final String timeStamp) {
        return dashboardPageService.getCardsWithFilter(timeStamp);
    }

    @GetMapping("/get-recent-transactions")
    public ResponseEntity<?> getRecentTransactions() {
        return dashboardPageService.getRecentTransactions();
    }


    @GetMapping("/get-card-time-stamps")
    public ResponseEntity<?> getCardTimeStamps() {
        return  dashboardPageService.getCardTimeStamps();
    }
}
