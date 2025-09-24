package com.Ecommerce.demo.Service.User.Admin.Dashboard;

import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.Repository.Invoice.InvoiceRepo;
import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;


@Component
@RequiredArgsConstructor
public final class DashboardSubSystem {

    private final InvoiceRepo invoiceRepo;
    private final Formatter formatter;




}