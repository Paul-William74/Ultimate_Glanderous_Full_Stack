// ProductSalesStats.java (inner class or separate file)
package com.Ecommerce.demo.DTO.Admin.Dashboard;

public class ProductSalesStats {
    public int quantitySold = 0;
    public double revenue = 0.0;
    public int frequency = 0;

    public void addSale(int quantity, double price) {
        this.quantitySold += quantity;
        this.revenue += quantity * price;
        this.frequency++;
    }

    public double calculateScore(double quantityWeight, double revenueWeight, double frequencyWeight) {
        return (quantitySold * quantityWeight) +
                (revenue * revenueWeight) +
                (frequency * frequencyWeight);
    }
}