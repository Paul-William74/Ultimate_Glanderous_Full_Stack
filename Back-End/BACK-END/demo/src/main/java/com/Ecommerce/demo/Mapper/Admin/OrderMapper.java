package com.Ecommerce.demo.Mapper.Admin;

import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.DTO.Admin.Orders.Order;
import com.Ecommerce.demo.DTO.Admin.Orders.OrderItem;
import com.Ecommerce.demo.Model.Cart.Cart;
import com.Ecommerce.demo.Model.Cart.CartItem;
import com.Ecommerce.demo.Model.Invoice.Invoice;
import com.Ecommerce.demo.Model.Invoice.InvoiceItem;
import com.Ecommerce.demo.Model.Product.Product;
import com.Ecommerce.demo.Model.Product.ProductImage;
import com.Ecommerce.demo.Model.Product.ProductPrice;
import com.Ecommerce.demo.Model.User.Address;
import com.Ecommerce.demo.Model.User.Customer;
import org.mapstruct.Mapper;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

@Mapper(componentModel = "spring")
public abstract class OrderMapper {

    @Autowired
    private Formatter formatter;


    public List<Order> mapOrders(List<Invoice> invoiceList) {
        return invoiceList.stream()
                .map(this::mapOrder)
                .toList();
    }

    public List<OrderItem> mapOrderItems(List<InvoiceItem> invoiceItems) {
        return invoiceItems.stream()
                .map(this::mapOrderItem)
                .toList();
    }


    private Order mapOrder(Invoice invoice) {
        Customer customer = invoice.getCustomer();
        String fullName = STR."\{customer.getFirstName()}  \{customer.getLastName()}";
        String formattedPrice = formatter.getFormattedPrice(invoice.getInvoiceTotal());
        String shipping = invoice.getInvoiceTotal() > 5500 ? "Free" : formatter.getFormattedPrice(500.0);
        String formattedSubtotal = formatter.getFormattedPrice(invoice.getSubTotal());
        String formattedTax = formatter.getFormattedPrice(invoice.getSubTotal() * Cart.TAX);

        return Order.builder()
                .customer(fullName)
                .date(invoice.getCreatedAt().toLocalDate().toString())
                .total(formattedPrice)
                .shipping(shipping)
                .paymentMethod("pay-pal")
                .shippingAddress(concatAddress(invoice.getAddress()))
                .customerEmail(customer.getEmail())
                .id(invoice.getInvoiceNumber())
                .status("processing")
                .subtotal(formattedSubtotal)
                .tax(formattedTax)
                .orderItems(mapOrderItems(invoice.getInvoiceItems()))
                .build();
    }

    private OrderItem mapOrderItem(InvoiceItem invoiceItem) {

        CartItem cartItem = invoiceItem.getCartItem();
        ProductPrice productPrice  =  cartItem.getProductPrice();
        Product product = productPrice.getProduct();
        String formattedPrice = formatter.getFormattedPrice(productPrice.getBasePrice());

        String imageUrl = product.getProductImages().stream()
                .filter(productImage -> productImage.getMaterial().equals(productPrice.getMaterial()))
                .map(ProductImage::getImgUrl)
                .findFirst()
                .orElse(product.getName());

        boolean isOnSale = invoiceItem.isOnSale();
        String discountPrice = null;
        String discountPercent = null;
        String formattedSubtotal = formatter.getFormattedPrice(cartItem.getSubTotal());
        if(isOnSale) {
            ProductPrice productPriceOnDiscount = invoiceItem.getCartItem()
                    .getProductPrice();
            double discPrice = productPriceOnDiscount.getBasePrice() * (1 - invoiceItem.getDiscountPercentage());

            discountPrice = formatter.getFormattedPrice(discPrice);
            discountPercent = String.valueOf(invoiceItem.getDiscountPercentage().intValue());
        }


        return OrderItem.builder()
                .name(product.getName())
                .image(imageUrl)
                .price(formattedPrice)
                .subtotal(formattedSubtotal)
                .material(productPrice.getMaterial().getLabel())
                .quantity(cartItem.getQuantity())
                .onSale(productPrice.isOnDiscount())
                .discountPrice(discountPrice)
                .discountPercentage(discountPercent)
                .build();
    }

    private String concatAddress(Address address) {
        return STR."\{address.getStreet()}, \{address.getCity()}," +
         STR."\{address.getProvince()}, \{address.getPostalCode()}";

    }
}
