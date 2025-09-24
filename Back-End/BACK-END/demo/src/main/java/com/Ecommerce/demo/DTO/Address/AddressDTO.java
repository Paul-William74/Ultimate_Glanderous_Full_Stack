package com.Ecommerce.demo.DTO.Address;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public final class AddressDTO {

    private Long id;
    private String firstName;
    private String lastName;
    private String city;
    private String province;
    private String postalCode;
    private String street;
    private String phoneNumber;
}
