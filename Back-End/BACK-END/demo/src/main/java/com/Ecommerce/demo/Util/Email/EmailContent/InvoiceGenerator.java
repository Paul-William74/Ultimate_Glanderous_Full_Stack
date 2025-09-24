package com.Ecommerce.demo.Util.Email.EmailContent;

import com.Ecommerce.demo.Components.Formatter;
import com.Ecommerce.demo.Model.Cart.CartItem;
import com.Ecommerce.demo.Model.Invoice.Invoice;
import com.Ecommerce.demo.Model.Product.Product;
import com.Ecommerce.demo.Model.Product.ProductPrice;
import com.Ecommerce.demo.Model.User.Address;
import com.Ecommerce.demo.Model.User.Customer;

import java.util.List;

public class InvoiceGenerator {

    public static String generateInvoice(Invoice invoiceData, boolean includePaymentInstructions, Customer customer,
                                         Address address, Formatter formatter) {

        StringBuilder sb = new StringBuilder();

        // Start HTML with luxury styling
        sb.append("<!DOCTYPE html>");
        sb.append("<html lang=\"en\">");
        sb.append("<head>");
        sb.append("<meta charset=\"UTF-8\">");
        sb.append("<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">");
        sb.append("<title>Glanderous Jewellery - Invoice</title>");
        sb.append("</head>");

        // Body with luxury styling
        sb.append("<body style=\"font-family: 'Georgia', 'Times New Roman', serif; line-height:1.6; margin:0; padding:0; background-color:#faf9f7; color:#2c2c2c;\">");

        // Main container
        sb.append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" bgcolor=\"#faf9f7\">");
        sb.append("<tr>");
        sb.append("<td align=\"center\" style=\"padding: 30px 0;\">");

        // Invoice container with elegant border
        sb.append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" bgcolor=\"#ffffff\" style=\"max-width: 800px; border-radius: 12px; overflow: hidden; box-shadow: 0 8px 40px rgba(0,0,0,0.08); border: 1px solid #e8e6e1;\">");

        // Luxury header with sophisticated gradient
        sb.append("<tr>");
        sb.append("<td style=\"background: linear-gradient(135deg, #8b7355 0%, #c9b18a 50%, #8b7355 100%); padding: 40px 20px; text-align: center; position: relative;\">");
        sb.append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">");
        sb.append("<tr>");
        sb.append("<td style=\"color: #ffffff; font-size: 36px; font-weight: bold; letter-spacing: 3px; text-shadow: 0 2px 4px rgba(0,0,0,0.3);\">");
        sb.append("GLANDEROUS");
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("<tr>");
        sb.append("<td style=\"color: #f5f0e6; font-size: 18px; letter-spacing: 4px; margin-top: 8px; text-shadow: 0 1px 2px rgba(0,0,0,0.2);\">");
        sb.append("JEWELLERY");
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("<tr>");
        sb.append("<td style=\"color: #f0e6d2; font-size: 24px; font-weight: bold; margin-top: 15px; letter-spacing: 2px;\">");
        sb.append("INVOICE");
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("</table>");
        sb.append("</td>");
        sb.append("</tr>");

        // Company and Client Information
        sb.append("<tr>");
        sb.append("<td style=\"padding: 30px; background: #ffffff;\">");
        sb.append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">");
        sb.append("<tr>");
        sb.append("<td width=\"50%\" valign=\"top\">");
        sb.append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">");
        sb.append("<tr>");
        sb.append("<td style=\"font-size: 16px; font-weight: bold; color: #8b7355; padding-bottom: 15px; border-bottom: 2px solid #f0ede5;\">");
        sb.append("FROM:");
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("<tr>");
        sb.append("<td style=\"font-size: 14px; color: #5a5a5a; line-height: 1.8; padding-top: 15px;\">");
        sb.append("Glanderous Jewellery<br>");
        sb.append("123 Luxury Avenue<br>");
        sb.append("Sandton, Johannesburg, 2196<br>");
        sb.append("Phone: +27 11 123 4567<br>");
        sb.append("Email: info@glanderous.co.za");
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("</table>");
        sb.append("</td>");
        sb.append("<td width=\"50%\" valign=\"top\">");
        sb.append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">");
        sb.append("<tr>");
        sb.append("<td style=\"font-size: 16px; font-weight: bold; color: #8b7355; padding-bottom: 15px; border-bottom: 2px solid #f0ede5;\">");
        sb.append("BILL TO:");
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("<tr>");
        sb.append("<td style=\"font-size: 14px; color: #5a5a5a; line-height: 1.8; padding-top: 15px;\">");
        sb.append(customer.getFirstName()).append(" ").append(customer.getLastName()).append("<br>");
        sb.append(address.getStreet()).append("<br>");
        sb.append(address.getCity()).append(", ").append(address.getPostalCode()).append("<br>");
        sb.append("Phone: ").append(customer.getPhoneNumber() != null ? customer.getPhoneNumber() : "N/A").append("<br>");
        sb.append("Email: ").append(customer.getEmail());
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("</table>");
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("</table>");
        sb.append("</td>");
        sb.append("</tr>");

        // Invoice Details with premium styling
        sb.append("<tr>");
        sb.append("<td style=\"padding: 20px 30px; background: linear-gradient(135deg, #f9f7f2 0%, #f5f1e8 100%); border-top: 1px solid #e8e6e1; border-bottom: 1px solid #e8e6e1;\">");
        sb.append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">");
        sb.append("<tr>");
        sb.append("<td width=\"25%\" valign=\"top\">");
        sb.append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">");
        sb.append("<tr>");
        sb.append("<td style=\"font-size: 12px; font-weight: bold; color: #8b7355; padding-bottom: 5px; text-transform: uppercase; letter-spacing: 1px;\">");
        sb.append("Invoice Number");
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("<tr>");
        sb.append("<td style=\"font-size: 16px; color: #2c2c2c; font-weight: bold;\">");
        sb.append(invoiceData.getInvoiceNumber());
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("</table>");
        sb.append("</td>");
        sb.append("<td width=\"25%\" valign=\"top\">");
        sb.append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">");
        sb.append("<tr>");
        sb.append("<td style=\"font-size: 12px; font-weight: bold; color: #8b7355; padding-bottom: 5px; text-transform: uppercase; letter-spacing: 1px;\">");
        sb.append("Invoice Date");
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("<tr>");
        sb.append("<td style=\"font-size: 16px; color: #2c2c2c; font-weight: bold;\">");
        sb.append(invoiceData.getCreatedAt().toLocalDate());
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("</table>");
        sb.append("</td>");
        sb.append("<td width=\"25%\" valign=\"top\">");
        sb.append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">");
        sb.append("<tr>");
        sb.append("<td style=\"font-size: 12px; font-weight: bold; color: #8b7355; padding-bottom: 5px; text-transform: uppercase; letter-spacing: 1px;\">");
        sb.append("Due Date");
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("<tr>");
        sb.append("<td style=\"font-size: 16px; color: #2c2c2c; font-weight: bold;\">");
        sb.append(invoiceData.getCreatedAt().plusMonths(1).plusDays(5).toLocalDate());
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("</table>");
        sb.append("</td>");
        sb.append("<td width=\"25%\" valign=\"top\">");
        sb.append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">");
        sb.append("<tr>");
        sb.append("<td style=\"font-size: 12px; font-weight: bold; color: #8b7355; padding-bottom: 5px; text-transform: uppercase; letter-spacing: 1px;\">");
        sb.append("Payment Terms");
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("<tr>");
        sb.append("<td style=\"font-size: 16px; color: #2c2c2c; font-weight: bold;\">");
        sb.append("Net 30");
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("</table>");
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("</table>");
        sb.append("</td>");
        sb.append("</tr>");

        // Items Table with luxury styling
        sb.append("<tr>");
        sb.append("<td style=\"padding: 30px;\">");
        sb.append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"border-collapse: collapse;\">");

        // Table Header
        sb.append("<tr>");
        sb.append("<th style=\"text-align: left; padding: 15px; background: #8b7355; color: #ffffff; font-size: 14px; font-weight: bold; letter-spacing: 1px; text-transform: uppercase; border-bottom: 2px solid #756146;\">");
        sb.append("Product");
        sb.append("</th>");
        sb.append("<th style=\"text-align: left; padding: 15px; background: #8b7355; color: #ffffff; font-size: 14px; font-weight: bold; letter-spacing: 1px; text-transform: uppercase; border-bottom: 2px solid #756146;\">");
        sb.append("Material");
        sb.append("</th>");
        sb.append("<th style=\"text-align: left; padding: 15px; background: #8b7355; color: #ffffff; font-size: 14px; font-weight: bold; letter-spacing: 1px; text-transform: uppercase; border-bottom: 2px solid #756146;\">");
        sb.append("Status");
        sb.append("</th>");
        sb.append("<th style=\"text-align: center; padding: 15px; background: #8b7355; color: #ffffff; font-size: 14px; font-weight: bold; letter-spacing: 1px; text-transform: uppercase; border-bottom: 2px solid #756146;\">");
        sb.append("Qty");
        sb.append("</th>");
        sb.append("<th style=\"text-align: right; padding: 15px; background: #8b7355; color: #ffffff; font-size: 14px; font-weight: bold; letter-spacing: 1px; text-transform: uppercase; border-bottom: 2px solid #756146;\">");
        sb.append("Price (ZAR)");
        sb.append("</th>");
        sb.append("</tr>");

        // Cart Items
        List<CartItem> cartItems = invoiceData.getCart().getCartItemList();
        for (CartItem item : cartItems) {
            ProductPrice productPrice = item.getProductPrice();
            Product product = productPrice.getProduct();

            String basePrice = formatter.getFormattedPrice(productPrice.getBasePrice());
            String discountPrice = formatter.getFormattedPrice(productPrice.getDiscountAmount());

            // Get product image URL
            String imageUrl = "";
            if (product.getProductImages() != null && !product.getProductImages().isEmpty()) {
                imageUrl = product.getProductImages().stream()
                        .filter(productImage -> productImage.getMaterial().equals(productPrice.getMaterial()))
                        .findFirst()
                        .map(productImage -> productImage.getImgUrl())
                        .orElse("");
            }

            sb.append("<tr>");
            sb.append("<td style=\"padding: 20px 15px; border-bottom: 1px solid #f0ede5;\">");
            sb.append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">");
            sb.append("<tr>");

            if (!imageUrl.isEmpty()) {
                sb.append("<td width=\"70\" valign=\"top\" style=\"padding-right: 15px;\">");
                sb.append("<img src=\"").append(imageUrl).append("\" alt=\"").append(product.getName())
                        .append("\" style=\"width: 70px; height: 70px; object-fit: cover; border: 1px solid #e8e6e1; border-radius: 4px;\">");
                sb.append("</td>");
            }

            sb.append("<td valign=\"top\">");
            sb.append("<strong style=\"font-size: 16px; color: #2c2c2c;\">").append(product.getName()).append("</strong><br>");
            sb.append("<span style=\"font-size: 14px; color: #8b7355;\">").append(productPrice.getMaterial().getLabel()).append("</span>");
            sb.append("</td>");
            sb.append("</tr>");
            sb.append("</table>");
            sb.append("</td>");
            sb.append("<td style=\"padding: 20px 15px; border-bottom: 1px solid #f0ede5; font-size: 14px; color: #5a5a5a;\">");
            sb.append(productPrice.getMaterial().getLabel());
            sb.append("</td>");
            sb.append("<td style=\"padding: 20px 15px; border-bottom: 1px solid #f0ede5;\">");

            if (productPrice.isOnDiscount()) {
                sb.append("<span style=\"background: #d4af37; color: #2c2c2c; padding: 4px 8px; border-radius: 12px; font-size: 12px; font-weight: bold;\">On Sale</span>");
            } else {
                sb.append("<span style=\"color: #5a5a5a; font-size: 14px;\">Regular</span>");
            }

            sb.append("</td>");
            sb.append("<td style=\"padding: 20px 15px; border-bottom: 1px solid #f0ede5; text-align: center; font-size: 14px; color: #2c2c2c; font-weight: bold;\">");
            sb.append(item.getQuantity());
            sb.append("</td>");
            sb.append("<td style=\"padding: 20px 15px; border-bottom: 1px solid #f0ede5; text-align: right;\">");

            if (productPrice.isOnDiscount()) {
                sb.append("<div style=\"font-size: 16px; color: #d4af37; font-weight: bold;\">").append(discountPrice).append("</div>");
                sb.append("<div style=\"font-size: 13px; color: #a0a0a0; text-decoration: line-through;\">").append(basePrice).append("</div>");
            } else {
                sb.append("<div style=\"font-size: 16px; color: #2c2c2c; font-weight: bold;\">").append(basePrice).append("</div>");
            }

            sb.append("</td>");
            sb.append("</tr>");
        }

        sb.append("</table>");
        sb.append("</td>");
        sb.append("</tr>");

        // Calculate values for summary
        String total = formatter.getFormattedPrice(invoiceData.getInvoiceTotal());
        String subTotal = formatter.getFormattedPrice(invoiceData.getSubTotal());
        String VAT = formatter.getFormattedPrice(invoiceData.getSubTotal() * 0.15);

        Double discountAmount = invoiceData.getInvoiceItems()
                .stream()
                .map(ii -> ii.getCartItem().getProductPrice())
                .filter(ProductPrice::isOnDiscount)
                .map(pp -> (pp.getBasePrice() - pp.getDiscountAmount()) *
                        invoiceData.getInvoiceItems().stream()
                                .filter(item -> item.getCartItem().getProductPrice().equals(pp))
                                .findFirst().get().getCartItem().getQuantity())
                .reduce(0.0, Double::sum);

        String formattedDiscount = formatter.getFormattedPrice(discountAmount);
        String shippingCost = !(invoiceData.getInvoiceTotal() > 5500) ?
                formatter.getFormattedPrice(350.0) : "Free";

        // Summary Section with premium styling
        sb.append("<tr>");
        sb.append("<td style=\"padding: 30px; background: linear-gradient(135deg, #f9f7f2 0%, #f5f1e8 100%); border-top: 2px solid #e8e6e1;\">");
        sb.append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">");
        sb.append("<tr>");
        sb.append("<td width=\"60%\"></td>");
        sb.append("<td width=\"40%\">");
        sb.append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">");
        sb.append("<tr>");
        sb.append("<td style=\"padding: 8px 0; font-size: 14px; color: #5a5a5a;\">");
        sb.append("Subtotal:");
        sb.append("</td>");
        sb.append("<td style=\"padding: 8px 0; font-size: 14px; color: #5a5a5a; text-align: right;\">");
        sb.append(subTotal);
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("<tr>");
        sb.append("<td style=\"padding: 8px 0; font-size: 14px; color: #5a5a5a;\">");
        sb.append("VAT (15%):");
        sb.append("</td>");
        sb.append("<td style=\"padding: 8px 0; font-size: 14px; color: #5a5a5a; text-align: right;\">");
        sb.append(VAT);
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("<tr>");
        sb.append("<td style=\"padding: 8px 0; font-size: 14px; color: #5a5a5a;\">");
        sb.append("Shipping:");
        sb.append("</td>");
        sb.append("<td style=\"padding: 8px 0; font-size: 14px; color: #5a5a5a; text-align: right;\">");
        sb.append(shippingCost);
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("<tr>");
        sb.append("<td style=\"padding: 8px 0; font-size: 14px; color: #5a5a5a;\">");
        sb.append("Discount:");
        sb.append("</td>");
        sb.append("<td style=\"padding: 8px 0; font-size: 14px; color: #d4af37; text-align: right;\">");
        sb.append("-").append(formattedDiscount);
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("<tr>");
        sb.append("<td style=\"padding: 15px 0; border-top: 2px solid #d4af37; font-size: 18px; font-weight: bold; color: #2c2c2c;\">");
        sb.append("Total:");
        sb.append("</td>");
        sb.append("<td style=\"padding: 15px 0; border-top: 2px solid #d4af37; font-size: 18px; font-weight: bold; color: #2c2c2c; text-align: right;\">");
        sb.append(total);
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("</table>");
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("</table>");
        sb.append("</td>");
        sb.append("</tr>");

        // Footer with luxury styling
        sb.append("<tr>");
        sb.append("<td style=\"background: linear-gradient(135deg, #2c2c2c 0%, #1a1a1a 100%); padding: 30px; text-align: center;\">");
        sb.append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">");
        sb.append("<tr>");
        sb.append("<td style=\"padding-bottom: 20px;\">");

        if (includePaymentInstructions) {
            sb.append("<p style=\"margin: 0 0 15px 0; font-size: 14px; color: #d4af37; font-weight: bold;\">Payment Instructions</p>");
            sb.append("<p style=\"margin: 0 0 10px 0; font-size: 13px; color: #cccccc;\">Please make payment via EFT to Account No: 123456789, Branch Code: 123456</p>");
            sb.append("<p style=\"margin: 0; font-size: 13px; color: #cccccc;\">Please include invoice number <strong style=\"color: #d4af37;\">").append(invoiceData.getInvoiceNumber()).append("</strong> as reference</p>");
        } else {
            sb.append("<p style=\"margin: 0 0 15px 0; font-size: 16px; color: #d4af37; font-weight: bold;\">Payment Successfully Processed</p>");
            sb.append("<p style=\"margin: 0; font-size: 14px; color: #cccccc;\">Thank you for your order. Your payment has been confirmed.</p>");
        }

        sb.append("</td>");
        sb.append("</tr>");
        sb.append("<tr>");
        sb.append("<td style=\"padding-top: 20px; border-top: 1px solid #444444;\">");
        sb.append("<p style=\"margin: 0 0 10px 0; font-size: 16px; color: #d4af37; font-weight: bold;\">Thank you for your business!</p>");
        sb.append("<p style=\"margin: 0; font-size: 12px; color: #999999;\">Glanderous Jewellery • Crafting timeless elegance since 1985</p>");
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("</table>");
        sb.append("</td>");
        sb.append("</tr>");

        // Close all tables
        sb.append("</table>");
        sb.append("</td>");
        sb.append("</tr>");
        sb.append("</table>");

        // End HTML
        sb.append("</body>");
        sb.append("</html>");

        return sb.toString();
    }
}