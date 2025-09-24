package com.Ecommerce.demo.Util.Email.EmailContent;

import com.Ecommerce.demo.Model.Cart.CartItem;
import com.Ecommerce.demo.Model.Product.Product;
import com.Ecommerce.demo.Model.Product.ProductImage;
import com.Ecommerce.demo.Model.Product.ProductPrice;

import java.util.List;

public class SaleNotifier {

    public static String buildCartSaleNotificationEmail(String firstName, List<CartItem> saleItems) {
        StringBuilder email = new StringBuilder();

        email.append("<!DOCTYPE html>")
                .append("<html lang=\"en\">")
                .append("<head>")
                .append("<meta charset=\"UTF-8\">")
                .append("<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">")
                .append("<title>🌟 Exclusive Price Drop at Glanderous Jewellery!</title>")
                .append("</head>")

                // Body with elegant styling
                .append("<body style=\"font-family: 'Georgia', 'Times New Roman', serif; line-height:1.6; margin:0; padding:0; background-color:#f8f5f0; color:#333333;\">")

                // Main container
                .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" bgcolor=\"#f8f5f0\">")
                .append("<tr>")
                .append("<td align=\"center\" style=\"padding: 20px 0;\">")

                // Email container
                .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" bgcolor=\"#ffffff\" style=\"max-width: 600px; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.1); border: 1px solid #e8e3d7;\">")

                // Luxury header with gold accent
                .append("<tr>")
                .append("<td style=\"background: linear-gradient(to right, #8b7355, #a8926d); padding: 30px 20px; text-align: center;\">")
                .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">")
                .append("<tr>")
                .append("<td style=\"color: #ffffff; font-size: 32px; font-weight: bold; letter-spacing: 2px;\">")
                .append("GLANDEROUS")
                .append("</td>")
                .append("</tr>")
                .append("<tr>")
                .append("<td style=\"color: #f0e6d2; font-size: 16px; margin-top: 5px; letter-spacing: 3px;\">")
                .append("JEWELLERY")
                .append("</td>")
                .append("</tr>")
                .append("</table>")
                .append("</td>")
                .append("</tr>")

                // Sale announcement banner
                .append("<tr>")
                .append("<td style=\"background: #d4af37; padding: 15px; text-align: center;\">")
                .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">")
                .append("<tr>")
                .append("<td style=\"color: #ffffff; font-size: 18px; font-weight: bold; letter-spacing: 1px;\">")
                .append("✨ EXCLUSIVE PRICE DROP ON YOUR CART ITEMS ✨")
                .append("</td>")
                .append("</tr>")
                .append("</table>")
                .append("</td>")
                .append("</tr>")

                // Content area
                .append("<tr>")
                .append("<td style=\"padding: 30px 20px;\">")
                .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">")

                // Greeting
                .append("<tr>")
                .append("<td style=\"padding-bottom: 20px;\">")
                .append("<p style=\"margin: 0 0 10px 0; font-size: 16px; color: #333333;\">Dear ").append(firstName).append(",</p>")
                .append("<p style=\"margin: 0; font-size: 16px; color: #555555;\">We're delighted to inform you that items in your cart have received special pricing. Don't miss this opportunity to acquire these exquisite pieces at exceptional value.</p>")
                .append("</td>")
                .append("</tr>")

                // Sale items header
                .append("<tr>")
                .append("<td style=\"padding: 15px 0; border-top: 2px solid #e8e3d7; border-bottom: 2px solid #e8e3d7;\">")
                .append("<h2 style=\"margin: 0; font-size: 22px; color: #8b7355; text-align: center;\">Your Exclusive Price Reductions</h2>")
                .append("</td>")
                .append("</tr>");

        // Dynamic Sale Items
        for (CartItem item : saleItems) {
            ProductPrice productPrice = item.getProductPrice();
            int discountPercent = productPrice.getDiscountPercentage().intValue();

            // Pick image matching the material
            String imgUrl = productPrice.getProduct().getProductImages()
                    .stream()
                    .filter(productImage -> productImage.getMaterial().equals(productPrice.getMaterial()))
                    .map(ProductImage::getImgUrl)
                    .findAny()
                    .orElse("");

            Product product = productPrice.getProduct();

            email.append("<tr>")
                    .append("<td style=\"padding: 20px 0; border-bottom: 1px solid #f0ece2;\">")
                    .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">")
                    .append("<tr>")
                    .append("<td width=\"100\" valign=\"top\" style=\"padding-right: 15px;\">");

            if (!imgUrl.isEmpty()) {
                email.append("<img src=\"").append(imgUrl).append("\" alt=\"").append(product.getName())
                        .append("\" style=\"width: 100px; height: 100px; object-fit: cover; border: 1px solid #e8e3d7; border-radius: 4px;\">");
            }

            email.append("</td>")
                    .append("<td valign=\"top\">")
                    .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">")
                    .append("<tr>")
                    .append("<td style=\"padding-bottom: 5px;\">")
                    .append("<h3 style=\"margin: 0; font-size: 18px; color: #333333; font-weight: bold;\">").append(product.getName()).append("</h3>")
                    .append("</td>")
                    .append("</tr>")
                    .append("<tr>")
                    .append("<td style=\"padding-bottom: 10px;\">")
                    .append("<p style=\"margin: 0; font-size: 14px; color: #777777;\">").append(productPrice.getMaterial().getLabel()).append("</p>")
                    .append("</td>")
                    .append("</tr>")
                    .append("<tr>")
                    .append("<td>")
                    .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">")
                    .append("<tr>")
                    .append("<td valign=\"middle\">")
                    .append("<span style=\"text-decoration: line-through; color: #999999; font-size: 16px; margin-right: 10px;\">R")
                    .append(String.format("%,.2f", productPrice.getBasePrice()))
                    .append("</span>")
                    .append("<span style=\"color: #d4af37; font-size: 20px; font-weight: bold;\">R")
                    .append(String.format("%,.2f", productPrice.getDiscountAmount()))
                    .append("</span>")
                    .append("</td>")
                    .append("<td width=\"80\" align=\"right\" valign=\"middle\">")
                    .append("<span style=\"background: #d4af37; color: #ffffff; padding: 5px 10px; border-radius: 12px; font-size: 12px; font-weight: bold;\">")
                    .append("-").append(discountPercent).append("%")
                    .append("</span>")
                    .append("</td>")
                    .append("</tr>")
                    .append("</table>")
                    .append("</td>")
                    .append("</tr>")
                    .append("</table>")
                    .append("</td>")
                    .append("</tr>")
                    .append("</table>")
                    .append("</td>")
                    .append("</tr>");
        }

        // Limited time offer section
        email.append("<tr>")
                .append("<td style=\"padding: 25px 0; text-align: center;\">")
                .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">")
                .append("<tr>")
                .append("<td style=\"background: #f9f7f2; padding: 20px; border-radius: 8px; border: 1px dashed #d4af37;\">")
                .append("<h3 style=\"margin: 0 0 10px 0; font-size: 18px; color: #8b7355;\">Limited Time Offer</h3>")
                .append("<p style=\"margin: 0; font-size: 15px; color: #666666;\">These special prices are reserved for you for a limited time. Complete your purchase to secure these exquisite pieces at their new reduced prices.</p>")
                .append("</td>")
                .append("</tr>")
                .append("</table>")
                .append("</td>")
                .append("</tr>")

                // Closing
                .append("<tr>")
                .append("<td style=\"padding-top: 20px;\">")
                .append("<p style=\"margin: 0 0 10px 0; font-size: 16px; color: #333333;\">With warm regards,</p>")
                .append("<p style=\"margin: 0; font-size: 18px; color: #8b7355; font-weight: bold;\">The Glanderous Jewellery Team</p>")
                .append("</td>")
                .append("</tr>")

                .append("</table>") // End content table
                .append("</td>")
                .append("</tr>")

                // Footer
                .append("<tr>")
                .append("<td style=\"background: #2c2c2c; padding: 20px; text-align: center;\">")
                .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">")
                .append("<tr>")
                .append("<td style=\"color: #d4af37; font-size: 16px; font-weight: bold; padding-bottom: 10px;\">")
                .append("Glanderous Jewellery")
                .append("</td>")
                .append("</tr>")
                .append("<tr>")
                .append("<td style=\"color: #cccccc; font-size: 12px; padding-bottom: 10px;\">")
                .append("123 Luxury Avenue, Sandton, Johannesburg, 2196<br>")
                .append("+27 11 123 4567 | info@glanderous.co.za")
                .append("</td>")
                .append("</tr>")
                .append("<tr>")
                .append("<td style=\"color: #999999; font-size: 11px;\">")
                .append("<a href=\"#\" style=\"color: #d4af37; text-decoration: none; margin: 0 10px;\">Unsubscribe</a> | ")
                .append("<a href=\"#\" style=\"color: #d4af37; text-decoration: none; margin: 0 10px;\">Contact Us</a> | ")
                .append("<a href=\"#\" style=\"color: #d4af37; text-decoration: none; margin: 0 10px;\">Privacy Policy</a>")
                .append("</td>")
                .append("</tr>")
                .append("</table>")
                .append("</td>")
                .append("</tr>")

                .append("</table>") // End email container
                .append("</td>")
                .append("</tr>")
                .append("</table>") // End main table

                .append("</body>")
                .append("</html>");

        return email.toString();
    }
}