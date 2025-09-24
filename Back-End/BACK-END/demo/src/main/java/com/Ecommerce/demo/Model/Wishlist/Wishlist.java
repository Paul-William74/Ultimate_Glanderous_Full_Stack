package com.Ecommerce.demo.Model.Wishlist;


import com.Ecommerce.demo.Model.Product.ProductPrice;
import com.Ecommerce.demo.Model.User.Customer;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity @Table(
        uniqueConstraints = @UniqueConstraint(columnNames = {"productPrice_id", "customer_id"})
)
public class Wishlist {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false) @JoinColumn(nullable = false)
    private ProductPrice productPrice;

    @ManyToOne(optional = false) @JoinColumn(nullable = false)
    private Customer customer;

}
