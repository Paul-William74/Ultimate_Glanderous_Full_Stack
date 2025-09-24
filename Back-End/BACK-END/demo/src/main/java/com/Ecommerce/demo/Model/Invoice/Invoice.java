package com.Ecommerce.demo.Model.Invoice;

import com.Ecommerce.demo.Model.Cart.Cart;
import com.Ecommerce.demo.Model.Cart.CartItem;
import com.Ecommerce.demo.Model.User.Address;
import com.Ecommerce.demo.Model.User.Customer;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.LinkedList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Data
public final class Invoice {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length =50)
    private String invoiceNumber;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @Column(nullable = false, unique = true, updatable = false)
    private String invoiceNumberFormat; ///format is INV-DATE-NUMBER-DAY

    @ManyToOne (optional = false) @JoinColumn(nullable = false)
    private Address address;

    @ManyToOne(optional = false) @JoinColumn(nullable = false)
    private Customer customer;

    @ManyToOne(optional = false) @JoinColumn(nullable = false)
    private Cart cart;

    @Column(nullable = false)
    private Double subTotal;

    @Column(nullable = false)
    private Double invoiceTotal;

    @OneToMany(mappedBy = "invoice", cascade = CascadeType.ALL, orphanRemoval = true)
    private final List<InvoiceItem> invoiceItems = new LinkedList<>();

    public Invoice(Address address, Customer customer, List<CartItem> cartItemList,
                   Double subTotal, Double invoiceTotal,Cart cart) {
        this.address = address;
        this.customer = customer;
        this.invoiceItems.addAll(configureInvoiceItems(cartItemList)); //add all the cart-items
        this.subTotal = subTotal;
        this.cart = cart;
        this.invoiceTotal = invoiceTotal;
    }


    private List<InvoiceItem> configureInvoiceItems(List<CartItem> cartItemList) {
        return cartItemList.stream()
                .map(cartItem -> new InvoiceItem(this, cartItem,
                        cartItem.getProductPrice().isOnDiscount(),
                        cartItem.getProductPrice().getDiscountPercentage()))
                .toList();
    }
}