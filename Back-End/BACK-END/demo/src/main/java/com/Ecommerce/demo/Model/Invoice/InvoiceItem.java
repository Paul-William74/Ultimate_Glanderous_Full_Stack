package com.Ecommerce.demo.Model.Invoice;


import com.Ecommerce.demo.Model.Cart.CartItem;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Data
public final class InvoiceItem {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false) @JoinColumn(nullable = false)
    private CartItem cartItem;

    private boolean isOnSale;

    private Double discountPercentage;

    @ManyToOne(optional = false) @JoinColumn(nullable = false)
    private Invoice invoice;

    public InvoiceItem(Invoice invoice, CartItem cartItem, boolean isOnSale, Double discountPercentage) {
        this.invoice = invoice;
        this.cartItem = cartItem;
        this.isOnSale = isOnSale;
        this.discountPercentage = discountPercentage;
    }
}
