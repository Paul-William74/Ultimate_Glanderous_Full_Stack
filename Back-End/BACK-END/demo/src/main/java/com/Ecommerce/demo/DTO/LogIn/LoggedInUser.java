package com.Ecommerce.demo.DTO.LogIn;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public final class LoggedInUser {

    private Long id;

    private String email;

    private String firstName;

    private String lastName;

    private boolean firstTimeCustomer;

    private String userType;
}

