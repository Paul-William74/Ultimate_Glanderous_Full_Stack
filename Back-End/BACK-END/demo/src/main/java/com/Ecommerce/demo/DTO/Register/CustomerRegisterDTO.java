package com.Ecommerce.demo.DTO.Register;

import lombok.Data;
import lombok.EqualsAndHashCode;

import java.util.LinkedList;
import java.util.List;

@EqualsAndHashCode(callSuper = true)
@Data
public final class CustomerRegisterDTO extends UserRegisterDTO {

    private final List<ReviewTestData> reviewTestDataList = new LinkedList<>();
}
