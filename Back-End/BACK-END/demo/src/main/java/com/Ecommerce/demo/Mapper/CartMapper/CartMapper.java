package com.Ecommerce.demo.Mapper.CartMapper;


import com.Ecommerce.demo.Components.Formatter;
import org.mapstruct.Mapper;
import org.springframework.beans.factory.annotation.Autowired;

@Mapper(componentModel = "spring")
public abstract class CartMapper {

    @Autowired private Formatter formatter;


}
