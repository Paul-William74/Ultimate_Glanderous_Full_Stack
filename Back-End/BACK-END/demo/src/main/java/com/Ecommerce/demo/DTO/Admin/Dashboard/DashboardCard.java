package com.Ecommerce.demo.DTO.Admin.Dashboard;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public final class DashboardCard {

    private String title;
    private String value;
    private String icon;
    private String trend;
    private String trendValue;

}
