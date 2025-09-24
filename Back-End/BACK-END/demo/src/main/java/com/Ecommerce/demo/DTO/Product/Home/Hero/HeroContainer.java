package com.Ecommerce.demo.DTO.Product.Home.Hero;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.LinkedList;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public final class HeroContainer {

    List<SliderData> sliderData= new LinkedList<>();
}
