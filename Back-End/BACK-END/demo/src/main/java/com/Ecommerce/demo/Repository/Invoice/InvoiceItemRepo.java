package com.Ecommerce.demo.Repository.Invoice;


import com.Ecommerce.demo.Model.Invoice.InvoiceItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface InvoiceItemRepo extends JpaRepository<InvoiceItem, Long> {


    @Query("SELECT pp, COUNT(ii) as salesCount, SIZE(p.reviews) as reviewsCount " +
            "FROM InvoiceItem ii " +
            "JOIN ii.cartItem ci " +
            "JOIN ci.productPrice pp " +
            "JOIN pp.product p " +
            "WHERE ii.invoice.createdAt >= :startDate " +
            "GROUP BY pp " +
            "ORDER BY salesCount DESC")
    List<Object[]> findBestSellingProductPrices(@Param("startDate") LocalDateTime startDate);


    @Query("SELECT pp, COUNT(ii) as salesCount, SIZE(p.reviews) as reviewsCount " +
            "FROM InvoiceItem ii " +
            "JOIN ii.cartItem ci " +
            "JOIN ci.productPrice pp " +
            "JOIN pp.product p " +
            "WHERE ii.invoice.createdAt >= :startDate " +
            "GROUP BY pp " +
            "ORDER BY salesCount DESC")
    List<Object[]> findAllSellingProductPrices(@Param("startDate") LocalDateTime startDate);


    @Query("SELECT pp, COUNT(ii) as salesCount, SIZE(p.reviews) as reviewsCount " +
            "FROM InvoiceItem ii " +
            "JOIN ii.cartItem ci " +
            "JOIN ci.productPrice pp " +
            "JOIN pp.product p " +
            "WHERE ii.invoice.createdAt >= :startDate " +
            "GROUP BY pp " +
            "HAVING COUNT(ii) > 0 " +
            "ORDER BY salesCount ASC")
    List<Object[]> findWorstSellingProductPrices(@Param("startDate") LocalDateTime startDate);

}
