package com.Ecommerce.demo.Model.Product;


import com.Ecommerce.demo.Model.Cart.CartItem;
import com.Ecommerce.demo.Model.Wishlist.Wishlist;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.LinkedList;
import java.util.List;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(
        uniqueConstraints = @UniqueConstraint(columnNames = {"material", "product_id"})
)
@Builder
public final class ProductPrice {

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 20)
    @Enumerated(EnumType.STRING)
    private MATERIAL material;

    @Column(nullable = false)
    private Double basePrice;

    @JsonIgnore
    @ManyToOne(optional = false) @JoinColumn(nullable = false)
    private Product product;

    @Column(nullable = false)
    private boolean onDiscount = false;

    @Column(nullable = false)
    private boolean isActive = true;

    @Column(nullable = false)
    private Double discountPercentage  =0.0;

    @Column(nullable = false)
    private Double discountAmount = 0.0;

    @OneToMany(mappedBy = "productPrice", cascade = CascadeType.ALL, orphanRemoval = true)
    private final List<Wishlist> wishlistEntries = new LinkedList<>();

    @OneToMany(mappedBy = "productPrice", cascade = CascadeType.ALL, orphanRemoval = true)
    private final List<CartItem> cartItemList = new LinkedList<>();




    public ProductPrice(MATERIAL material, Double basePrice, Product product) {
        this.material = material;
        this.basePrice = basePrice;
        this.product = product;
    }

    public void setDiscountInformation(Double percentOff) {
        this.discountAmount = basePrice - (basePrice * percentOff);
        this.discountPercentage = percentOff * 100;
        this.onDiscount = true;
    }

    public void removeDiscountOffer() {
        this.discountPercentage = 0.0;
        this.onDiscount = false;
        this.discountAmount = 0.0;
    }

}
