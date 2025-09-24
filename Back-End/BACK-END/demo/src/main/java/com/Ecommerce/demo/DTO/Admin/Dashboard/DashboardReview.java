package com.Ecommerce.demo.DTO.Admin.Dashboard;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public final class DashboardReview {

    private Long id;

    private String customer;

    private  String product;

    private String rating;

    private String comment;

    private String date;

    private String avatar;
}
