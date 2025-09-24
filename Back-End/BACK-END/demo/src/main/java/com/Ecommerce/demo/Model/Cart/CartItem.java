package com.Ecommerce.demo.Model.Cart;


import com.Ecommerce.demo.Model.Product.ProductPrice;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@Entity
@NoArgsConstructor
public final class CartItem {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Integer quantity;

    @JsonIgnore
    @ManyToOne(optional = false) @JoinColumn(nullable = false)
    private ProductPrice productPrice;

    @Column(nullable = false)
    private Double subTotal;

    @JsonIgnore
    @ManyToOne @JoinColumn(nullable = false)
    private Cart cart;


    public CartItem(Integer quantity, ProductPrice productPrice, Double subTotal, Cart cart) {
        this.quantity = quantity;
        this.productPrice = productPrice;
        this.subTotal = subTotal;
        this.cart = cart;
    }
}
