package com.Ecommerce.demo.Mapper.AddressMapper;

import com.Ecommerce.demo.DTO.Address.AddressDTO;
import com.Ecommerce.demo.DTO.Address.AddressRequestDTO;
import com.Ecommerce.demo.Model.User.Address;
import com.Ecommerce.demo.Model.User.Customer;
import com.Ecommerce.demo.Model.User.User;
import jdk.jfr.Name;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;

import java.util.List;

@Mapper(componentModel = "spring")
public interface AddressMapper {

    Address toAddress(AddressRequestDTO addressRequestDTO);
    AddressRequestDTO toAddressDTO(Address address);


    @Named("mapCustomerFirst")
    default String mapCustomerFirstName(User customer) {
        return customer.getFirstName();
    }

    @Named("mapCustomerLast")
    default String mapCustomerLastName(User customer) {
        return customer.getLastName();
    }

    @Named("mapPhoneNumber")
    default String mapPhoneNumber(User customer) {return customer.getPhoneNumber();}



    @Mapping(target = "firstName", source = "user",qualifiedByName = "mapCustomerFirst")
    @Mapping(target = "lastName", source = "user",qualifiedByName = "mapCustomerLast")
    @Mapping(target = "phoneNumber", source = "user", qualifiedByName = "mapPhoneNumber")
    AddressDTO toAddressToSend(Address address);
    List<AddressDTO> toAddressesToSend(List<Address> addressList);
 }
