package com.Ecommerce.demo.Util.Email.EmailContent;

public class CustomerRegistration {

    public static String buildWelcomeEmail(String firstName, String lastName) {
        StringBuilder emailBuilder = new StringBuilder();

        emailBuilder.append("<!DOCTYPE html>")
                .append("<html lang=\"en\">")
                .append("<head>")
                .append("<meta charset=\"UTF-8\">")
                .append("<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">")
                .append("<title>Welcome to Glanderous Jewellery</title>")
                .append("</head>")

                // Body with luxury styling
                .append("<body style=\"font-family: 'Georgia', 'Times New Roman', serif; line-height:1.6; margin:0; padding:0; background-color:#faf9f7; color:#2c2c2c;\">")

                // Main container
                .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" bgcolor=\"#faf9f7\">")
                .append("<tr>")
                .append("<td align=\"center\" style=\"padding: 30px 0;\">")

                // Email container with elegant border
                .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" bgcolor=\"#ffffff\" style=\"max-width: 600px; border-radius: 12px; overflow: hidden; box-shadow: 0 8px 40px rgba(0,0,0,0.08); border: 1px solid #e8e6e1;\">")

                // Luxury header with sophisticated gradient
                .append("<tr>")
                .append("<td style=\"background: linear-gradient(135deg, #8b7355 0%, #c9b18a 50%, #8b7355 100%); padding: 40px 20px; text-align: center; position: relative;\">")
                .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">")
                .append("<tr>")
                .append("<td style=\"color: #ffffff; font-size: 36px; font-weight: bold; letter-spacing: 3px; text-shadow: 0 2px 4px rgba(0,0,0,0.3);\">")
                .append("GLANDEROUS")
                .append("</td>")
                .append("</tr>")
                .append("<tr>")
                .append("<td style=\"color: #f5f0e6; font-size: 18px; letter-spacing: 4px; margin-top: 8px; text-shadow: 0 1px 2px rgba(0,0,0,0.2);\">")
                .append("JEWELLERY")
                .append("</td>")
                .append("</tr>")
                .append("</table>")
                .append("</td>")
                .append("</tr>")

                // Welcome announcement banner
                .append("<tr>")
                .append("<td style=\"background: linear-gradient(90deg, #d4af37 0%, #f4e4a6 50%, #d4af37 100%); padding: 20px; text-align: center; border-bottom: 3px solid #b8941f;\">")
                .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">")
                .append("<tr>")
                .append("<td style=\"color: #2c2c2c; font-size: 20px; font-weight: bold; letter-spacing: 1.5px; text-shadow: 0 1px 2px rgba(255,255,255,0.5);\">")
                .append("WELCOME TO THE FAMILY - EXCLUSIVE MEMBER BENEFITS")
                .append("</td>")
                .append("</tr>")
                .append("</table>")
                .append("</td>")
                .append("</tr>")

                // Content area
                .append("<tr>")
                .append("<td style=\"padding: 40px 30px; background: #ffffff;\">")
                .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">")

                // Personalized greeting
                .append("<tr>")
                .append("<td style=\"padding-bottom: 25px;\">")
                .append("<p style=\"margin: 0 0 12px 0; font-size: 18px; color: #2c2c2c; font-weight: bold;\">Dear ").append(firstName).append(" ").append(lastName).append(",</p>")
                .append("<p style=\"margin: 0; font-size: 16px; color: #5a5a5a; line-height: 1.7;\">It is with great pleasure that we welcome you to Glanderous Jewellery. Your journey into the world of exceptional craftsmanship and timeless elegance begins today.</p>")
                .append("</td>")
                .append("</tr>")

                // Special Discount Offer
                .append("<tr>")
                .append("<td style=\"padding: 25px 0;\">")
                .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">")
                .append("<tr>")
                .append("<td style=\"background: linear-gradient(135deg, #d4af37 0%, #f4e4a6 100%); padding: 30px; border-radius: 10px; border: 3px solid #b8941f; text-align: center; position: relative;\">")
                .append("<div style=\"position: absolute; top: -15px; left: 50%; transform: translateX(-50%); background: #8b7355; color: #ffffff; padding: 8px 25px; border-radius: 20px; font-size: 16px; font-weight: bold;\">EXCLUSIVE OFFER</div>")
                .append("<h3 style=\"margin: 15px 0 10px 0; font-size: 28px; color: #2c2c2c; font-weight: bold;\">20% OFF YOUR FIRST PURCHASE</h3>")
                .append("<div style=\"font-size: 42px; color: #8b7355; font-weight: bold; text-shadow: 0 2px 4px rgba(0,0,0,0.1); margin: 15px 0;\">")
                .append("</div>")
                .append("<p style=\"margin: 0; font-size: 16px; color: #2c2c2c; font-weight: bold;\">Use this code at checkout</p>")
                .append("<p style=\"margin: 10px 0 0 0; font-size: 14px; color: #5a5a5a;\">Valid for 30 days on your first order</p>")
                .append("</td>")
                .append("</tr>")
                .append("</table>")
                .append("</td>")
                .append("</tr>")

                // Welcome message
                .append("<tr>")
                .append("<td style=\"padding: 20px 0;\">")
                .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">")
                .append("<tr>")
                .append("<td style=\"background: #f9f7f2; padding: 20px; border-radius: 8px; border-left: 4px solid #d4af37;\">")
                .append("<p style=\"margin: 0; font-size: 16px; color: #5a5a5a; line-height: 1.6;\">As a valued member of our exclusive community, we look forward to providing you with exceptional experiences that transcend the ordinary.</p>")
                .append("</td>")
                .append("</tr>")
                .append("</table>")
                .append("</td>")
                .append("</tr>")

                // Benefits Section
                .append("<tr>")
                .append("<td style=\"padding: 20px 0;\">")
                .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">")
                .append("<tr>")
                .append("<td style=\"padding-bottom: 15px;\">")
                .append("<h4 style=\"margin: 0; font-size: 18px; color: #8b7355; text-align: center;\">Member Exclusive Benefits</h4>")
                .append("</td>")
                .append("</tr>")
                .append("<tr>")
                .append("<td>")
                .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">")
                .append("<tr>")
                .append("<td width=\"33%\" align=\"center\" style=\"padding: 10px;\">")
                .append("<div style=\"background: #f9f7f2; padding: 15px; border-radius: 8px; height: 100px;\">")
                .append("<div style=\"font-size: 24px; color: #d4af37; margin-bottom: 5px;\"></div>")
                .append("<p style=\"margin: 0; font-size: 13px; color: #5a5a5a;\">Early Access to New Collections</p>")
                .append("</div>")
                .append("</td>")
                .append("<td width=\"33%\" align=\"center\" style=\"padding: 10px;\">")
                .append("<div style=\"background: #f9f7f2; padding: 15px; border-radius: 8px; height: 100px;\">")
                .append("<div style=\"font-size: 24px; color: #d4af37; margin-bottom: 5px;\"></div>")
                .append("<p style=\"margin: 0; font-size: 13px; color: #5a5a5a;\">Personalized Shopping Assistance</p>")
                .append("</div>")
                .append("</td>")
                .append("<td width=\"33%\" align=\"center\" style=\"padding: 10px;\">")
                .append("<div style=\"background: #f9f7f2; padding: 15px; border-radius: 8px; height: 100px;\">")
                .append("<div style=\"font-size: 24px; color: #d4af37; margin-bottom: 5px;\"></div>")
                .append("<p style=\"margin: 0; font-size: 13px; color: #5a5a5a;\">Exclusive Member-Only Events</p>")
                .append("</div>")
                .append("</td>")
                .append("</tr>")
                .append("</table>")
                .append("</td>")
                .append("</tr>")
                .append("</table>")
                .append("</td>")
                .append("</tr>")

                // CTA Button
                .append("<tr>")
                .append("<td style=\"padding: 25px 0;\">")
                .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">")
                .append("<tr>")
                .append("<td align=\"center\">")
                .append("<a href=\"https://www.glanderous.co.za\" style=\"display: inline-block; background: linear-gradient(135deg, #8b7355 0%, #c9b18a 100%); color: #ffffff; text-decoration: none; padding: 16px 40px; border-radius: 30px; font-size: 16px; font-weight: bold; letter-spacing: 1px; box-shadow: 0 4px 15px rgba(139, 115, 85, 0.3); transition: all 0.3s;\">")
                .append("SHOP NOW WITH 20% OFF")
                .append("</a>")
                .append("</td>")
                .append("</tr>")
                .append("</table>")
                .append("</td>")
                .append("</tr>")

                // Discount Reminder
                .append("<tr>")
                .append("<td style=\"padding: 15px 0; text-align: center;\">")
                .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">")
                .append("<tr>")
                .append("<td style=\"background: #fef9f0; padding: 15px; border-radius: 6px; border: 1px dashed #d4af37;\">")
                .append("<p style=\"margin: 0; font-size: 14px; color: #8b7355; font-weight: bold;\">")
                .append("Don't forget to use your welcome code at checkout for your 20% discount!")
                .append("</p>")
                .append("</td>")
                .append("</tr>")
                .append("</table>")
                .append("</td>")
                .append("</tr>")

                // Closing message
                .append("<tr>")
                .append("<td style=\"padding-top: 20px; border-top: 1px solid #f0ede5;\">")
                .append("<p style=\"margin: 0 0 10px 0; font-size: 16px; color: #2c2c2c;\">With warm regards,</p>")
                .append("<p style=\"margin: 0; font-size: 18px; color: #8b7355; font-weight: bold;\">The Glanderous Jewellery Team</p>")
                .append("</td>")
                .append("</tr>")

                .append("</table>") // End content table
                .append("</td>")
                .append("</tr>")

                // Premium footer
                .append("<tr>")
                .append("<td style=\"background: linear-gradient(135deg, #2c2c2c 0%, #1a1a1a 100%); padding: 30px 20px; text-align: center;\">")
                .append("<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">")
                .append("<tr>")
                .append("<td style=\"padding-bottom: 15px;\">")
                .append("<span style=\"color: #d4af37; font-size: 20px; font-weight: bold; letter-spacing: 2px;\">GLANDEROUS JEWELLERY</span>")
                .append("</td>")
                .append("</tr>")
                .append("<tr>")
                .append("<td style=\"padding-bottom: 15px;\">")
                .append("<p style=\"margin: 0; color: #cccccc; font-size: 13px; line-height: 1.5;\">")
                .append("123 Luxury Avenue • Sandton, Johannesburg 2196<br>")
                .append("+27 11 123 4567 • concierge@glanderous.co.za")
                .append("</p>")
                .append("</td>")
                .append("</tr>")
                .append("<tr>")
                .append("<td style=\"padding-bottom: 15px;\">")
                .append("<p style=\"margin: 0;\">")
                .append("<a href=\"#\" style=\"color: #d4af37; text-decoration: none; margin: 0 12px; font-size: 12px; border-bottom: 1px solid transparent; transition: border-bottom 0.3s;\">Unsubscribe</a>")
                .append("<span style=\"color: #666666;\">•</span>")
                .append("<a href=\"#\" style=\"color: #d4af37; text-decoration: none; margin: 0 12px; font-size: 12px; border-bottom: 1px solid transparent; transition: border-bottom 0.3s;\">Contact Concierge</a>")
                .append("<span style=\"color: #666666;\">•</span>")
                .append("<a href=\"#\" style=\"color: #d4af37; text-decoration: none; margin: 0 12px; font-size: 12px; border-bottom: 1px solid transparent; transition: border-bottom 0.3s;\">Privacy</a>")
                .append("</p>")
                .append("</td>")
                .append("</tr>")
                .append("<tr>")
                .append("<td>")
                .append("<p style=\"margin: 0; color: #666666; font-size: 11px; font-style: italic;\">")
                .append("Crafting timeless elegance since 1985")
                .append("</p>")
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

        return emailBuilder.toString();
    }
}