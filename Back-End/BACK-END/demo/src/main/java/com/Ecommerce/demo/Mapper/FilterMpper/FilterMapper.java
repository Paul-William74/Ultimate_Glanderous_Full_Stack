package com.Ecommerce.demo.Mapper.FilterMpper;

import com.Ecommerce.demo.DTO.Product.Shop.Filters.BaseFilter;
import com.Ecommerce.demo.DTO.Product.Shop.Filters.FilterContainer;
import com.Ecommerce.demo.DTO.Product.Shop.Filters.PriceRange;
import com.Ecommerce.demo.Model.Product.GEMSTONE;
import com.Ecommerce.demo.Model.Product.Product;
import com.Ecommerce.demo.Model.Product.ProductPrice;
import org.mapstruct.Mapper;

import java.util.List;
import java.util.Objects;

@Mapper(componentModel = "spring")
public abstract class FilterMapper {

    private List<BaseFilter> jeweleryTypeFilters(List<Product> products) {
        return products.stream()
                .map(Product::getJeweleryType)
                .filter(Objects::nonNull)
                .distinct()
                .map(jewelery_type ->
                {
                    int count = (int) products.stream()
                            .filter(p -> p.getJeweleryType() == jewelery_type)
                            .distinct()
                            .count(); //get the count of products for that jewellery type
                    return new BaseFilter(
                            jewelery_type.getType(),
                            count
                    );

                })
                .toList();
    }

    private List<BaseFilter> materialFilters(List<Product> products) {
        return products.stream()
                .map(product -> product.getProductPrices().stream()
                        .map(price -> price.getMaterial())
                        .filter(Objects::nonNull)
                        .distinct()
                        .toList()
                )
                .flatMap(List::stream)
                .distinct()
                .map(material -> {
                    int count = (int) products.stream()
                            .filter(product -> product.getProductPrices().stream()
                                    .anyMatch(price -> price.getMaterial() == material))
                            .distinct()
                            .count(); //get the count of products for that material
                    return new BaseFilter(
                            material.getLabel(),
                            count
                    );
                })
                .toList();
    }

    private List<PriceRange> productPriceRangeFilters(List<Product> products) {
        List<Double> allPrices = products.stream()
                .flatMap(product -> product.getProductPrices().stream())
                .map(ProductPrice::getBasePrice)
                .filter(Objects::nonNull)
                .distinct()
                .sorted()
                .toList();

        // Count products in each default range
        int under5000 = Math.toIntExact(allPrices.stream().filter(price -> price < 5000).count());
        int range5000to10000 = Math.toIntExact(allPrices.stream().filter(price -> price >= 5000 && price < 10000).count());
        int range10000to20000 = Math.toIntExact(allPrices.stream().filter(price -> price >= 10000 && price < 20000).count());
        int over20000 = Math.toIntExact(allPrices.stream().filter(price -> price >= 20000).count());

        return List.of(
                new PriceRange("u-5000", under5000, "Under R5,000"),
                new PriceRange("u-10000", range5000to10000, "Under R10,000"),
                new PriceRange("u-20000", range10000to20000, "Under R20,000"),
                new PriceRange("up-20000", over20000, "Over R20,000")
        );


    }

    private List<BaseFilter> gemStonesFilter(List<Product> products) {
        return products.stream()
                .flatMap(product -> product.getGemStones().stream()) // Assuming getGemStones() returns List<GemStone>
                .filter(Objects::nonNull)
                .map(GEMSTONE::getLabel) // Assuming GemStone has a getType() method
                .distinct()
                .map(gemstoneType -> {
                    int count = (int) products.stream()
                            .filter(product -> product.getGemStones().stream()
                                    .anyMatch(gemstone -> gemstone.getLabel().equals(gemstoneType)))
                            .distinct()
                            .count(); // Get the count of products containing this gemstone type
                    return new BaseFilter(
                            gemstoneType,
                            count
                    );
                })
                .toList();
    }


    public FilterContainer mapToFilterContainer(List<Product> products) {
        FilterContainer container = new FilterContainer();

        container.getCategories().addAll(jeweleryTypeFilters(products));
        container.getMaterials().addAll(materialFilters(products));
        container.getPriceRanges().addAll(productPriceRangeFilters(products));
        container.getGemstones().addAll(gemStonesFilter(products));
        return container;
    }
}
