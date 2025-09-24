package com.Ecommerce.demo.Service.User.Admin;

import com.Ecommerce.demo.Repository.Invoice.InvoiceRepo;
import com.Ecommerce.demo.Service.User.Admin.Dashboard.DashboardSubSystem;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;



@Service
@RequiredArgsConstructor
public class AdminAnalyticsService {

    private final InvoiceRepo invoiceRepo;
    private final DashboardSubSystem dashboardSubSystem;

    public ResponseEntity<?> getRecentDashboardAnalytics() {


        return null;
    }

}
