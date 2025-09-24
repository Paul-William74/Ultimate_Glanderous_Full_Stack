package com.Ecommerce.demo.Service.PDF_serive;

import com.Ecommerce.demo.Model.Product.Product;
import com.Ecommerce.demo.Model.Product.ProductPrice;

import com.Ecommerce.demo.Repository.Product.ProductPriceRepo;
import com.Ecommerce.demo.Repository.Product.ProductsRepo;
import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PDFService {

    private final ProductsRepo productRepository;
    private final ProductPriceRepo productPriceRepository;

    public byte[] generateProductsTestDataPDF() {
        try (ByteArrayOutputStream outputStream = new ByteArrayOutputStream()) {
            Document document = new Document(PageSize.A4);
            PdfWriter.getInstance(document, outputStream);
            document.open();

            // Add title
            Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 24);
            Paragraph title = new Paragraph("E-Commerce Test Data Report", titleFont);
            title.setAlignment(Element.ALIGN_CENTER);
            title.setSpacingAfter(20f);
            document.add(title);

            // Get all products and prices
            List<Product> products = productRepository.findAll();
            List<ProductPrice> prices = productPriceRepository.findAll();

            // Add products section
            addProductsSection(document, products);

            // Add page break
            document.newPage();

            // Add prices section
            addProductPricesSection(document, prices);

            document.close();
            return outputStream.toByteArray();

        } catch (Exception e) {
            throw new RuntimeException("Error generating PDF: " + e.getMessage(), e);
        }
    }

    private void addProductsSection(Document document, List<Product> products) throws DocumentException {
        Font sectionFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 18);
        Paragraph sectionTitle = new Paragraph("Products Data", sectionFont);
        sectionTitle.setSpacingAfter(15f);
        document.add(sectionTitle);

        if (products.isEmpty()) {
            document.add(new Paragraph("No products found in the database."));
            return;
        }

        // Create products table
        PdfPTable table = new PdfPTable(6);
        table.setWidthPercentage(100);
        table.setSpacingBefore(10f);

        // Table headers
        addTableHeader(table, "ID", "Name", "Type", "Active", "Gemstones", "Created At");

        // Table rows
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");

        for (Product product : products) {
            table.addCell(createCell(String.valueOf(product.getId())));
            table.addCell(createCell(product.getName()));
            table.addCell(createCell(product.getJeweleryType().toString()));
            table.addCell(createCell(product.isActive() ? "Yes" : "No"));
            table.addCell(createCell(product.getGemStones().toString()));
            table.addCell(createCell(product.getCreatedAt() != null ?
                    product.getCreatedAt().format(formatter) : "N/A"));
        }

        document.add(table);

        // Add summary
        Paragraph summary = new Paragraph(
                String.format("Total Products: %d | Active: %d",
                        products.size(),
                        products.stream().filter(Product::isActive).count()
                )
        );
        summary.setSpacingBefore(10f);
        document.add(summary);
    }

    private void addProductPricesSection(Document document, List<ProductPrice> prices) throws DocumentException {
        Font sectionFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 18);
        Paragraph sectionTitle = new Paragraph("Product Prices Data", sectionFont);
        sectionTitle.setSpacingAfter(15f);
        document.add(sectionTitle);

        if (prices.isEmpty()) {
            document.add(new Paragraph("No product prices found in the database."));
            return;
        }

        // Create prices table
        PdfPTable table = new PdfPTable(8);
        table.setWidthPercentage(100);
        table.setSpacingBefore(10f);

        // Table headers
        addTableHeader(table, "ID", "Product ID", "Material", "Base Price",
                "On Discount", "Discount %", "Discount Amount", "Active");

        // Table rows
        for (ProductPrice price : prices) {
            table.addCell(createCell(String.valueOf(price.getId())));
            table.addCell(createCell(String.valueOf(price.getProduct().getId())));
            table.addCell(createCell(price.getMaterial().toString()));
            table.addCell(createCell(String.format("$%.2f", price.getBasePrice())));
            table.addCell(createCell(price.isOnDiscount() ? "Yes" : "No"));
            table.addCell(createCell(String.format("%.1f%%", price.getDiscountPercentage())));
            table.addCell(createCell(String.format("$%.2f", price.getDiscountAmount())));
            table.addCell(createCell(price.isActive() ? "Yes" : "No"));
        }

        document.add(table);

        // Add summary
        long activePrices = prices.stream().filter(ProductPrice::isActive).count();
        long discountedPrices = prices.stream().filter(ProductPrice::isOnDiscount).count();

        Paragraph summary = new Paragraph(
                String.format("Total Prices: %d | Active: %d | On Discount: %d",
                        prices.size(), activePrices, discountedPrices
                )
        );
        summary.setSpacingBefore(10f);
        document.add(summary);
    }

    private void addTableHeader(PdfPTable table, String... headers) {
        Font headerFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 12);

        for (String header : headers) {
            PdfPCell cell = new PdfPCell();
            cell.setPhrase(new Phrase(header, headerFont));
            cell.setHorizontalAlignment(Element.ALIGN_CENTER);
            cell.setPadding(8f);
            table.addCell(cell);
        }
    }

    private PdfPCell createCell(String content) {
        PdfPCell cell = new PdfPCell(new Phrase(content));
        cell.setPadding(5f);
        return cell;
    }
}