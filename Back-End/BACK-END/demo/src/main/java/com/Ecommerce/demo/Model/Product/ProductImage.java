package com.Ecommerce.demo.Model.Product;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@NoArgsConstructor
@AllArgsConstructor
@Data
@Builder
public final class ProductImage {

    @Id @GeneratedValue(strategy = jakarta.persistence.GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 5000, unique = true)
    private String imgUrl;

    @Column(nullable = false, length = 20)
    @Enumerated(EnumType.STRING)
    private IMAGE_TYPE imageType;

    @ManyToOne (optional = false) @JoinColumn(nullable = false)
    private Product product;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private MATERIAL material;


    public ProductImage(MATERIAL material, Product product, String imgUrl, IMAGE_TYPE imageType) {
        this.material = material;
        this.product = product;
        this.imgUrl = imgUrl;
        this.imageType = imageType;
    }
}


