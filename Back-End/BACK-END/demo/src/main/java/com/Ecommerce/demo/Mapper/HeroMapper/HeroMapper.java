package com.Ecommerce.demo.Mapper.HeroMapper;

import com.Ecommerce.demo.DTO.Product.Home.Hero.HeroContainer;
import com.Ecommerce.demo.DTO.Product.Home.Hero.SliderData;
import org.mapstruct.Mapper;
import org.springframework.core.io.Resource;
import org.springframework.core.io.support.PathMatchingResourcePatternResolver;
import org.springframework.core.io.support.ResourcePatternResolver;
import org.springframework.http.ResponseEntity;

import java.util.LinkedList;
import java.util.List;

@Mapper(componentModel = "spring")
public abstract class HeroMapper {


    private List<SliderData> getSliderData() {

        Resource[] resources;
        ResourcePatternResolver resolver = new PathMatchingResourcePatternResolver();

        try {
            resources = resolver.getResources("classpath:/static/images/hero/*.*");
        }catch (Exception e) {
            System.err.println(e.getMessage());
            return null;
        }

        List<SliderData> sliderDataList = new LinkedList<>();
        String baseUrl ="http://localhost:8080/images/hero/";
        for (Resource res : resources) {
            String filename = res.getFilename();
            if (filename == null) continue;
            else {
                SliderData sliderData = new SliderData();
                sliderData.setImage(baseUrl + filename); //set the image
                sliderData.setTitleItalic("Welcome to Granderous.");
                sliderData.setTitleRest("Its Not Just Jewellery. It's a Lifetime Experience");
                sliderData.setSubtitle("Discover our exclusive collection");
                sliderDataList.add(sliderData);
            }
        }

        return sliderDataList;
    }


    public HeroContainer heroContainer() {
        return new HeroContainer(getSliderData());
    }
}
