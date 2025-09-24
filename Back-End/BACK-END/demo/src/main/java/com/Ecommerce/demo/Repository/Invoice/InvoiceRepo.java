package com.Ecommerce.demo.Repository.Invoice;

import com.Ecommerce.demo.Model.Invoice.Invoice;
import com.Ecommerce.demo.Model.User.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface InvoiceRepo extends JpaRepository<Invoice, Long> {


    @Query("SELECT COUNT(i) FROM Invoice i WHERE i.createdAt >=:start AND i.createdAt <:end")
    int countInvoicesForToday(@Param("start") LocalDateTime start,
                              @Param("end") LocalDateTime end);


    @Query("SELECT i FROM Invoice i WHERE i.createdAt >= :start AND i.createdAt <= :end")
    List<Invoice> findInvoicesFromThisMonth(@Param("start") LocalDateTime start,
                                            @Param("end") LocalDateTime end);


    @Query("SELECT inv FROM Invoice inv " +
            "JOIN FETCH inv.invoiceItems ii " +
            "JOIN FETCH ii.cartItem ci " +
            "JOIN FETCH ci.productPrice pp " +
            "JOIN FETCH pp.product p " +
            "WHERE inv.createdAt BETWEEN :startDate AND :endDate")
    List<Invoice> findInvoicesWithItemsByDateRange(@Param("startDate") LocalDateTime startDate,
                                                   @Param("endDate") LocalDateTime endDate);


    @Query("SELECT DISTINCT inv FROM Invoice inv " +
            "JOIN FETCH inv.invoiceItems ii " +
            "JOIN FETCH ii.cartItem ci " +
            "JOIN FETCH ci.productPrice pp " +
            "JOIN FETCH pp.product p " +
            "WHERE pp.onDiscount = true")
    List<Invoice> findInvoicesWithSaleItems();


    List<Invoice> findByCustomer(Customer customer);

}

