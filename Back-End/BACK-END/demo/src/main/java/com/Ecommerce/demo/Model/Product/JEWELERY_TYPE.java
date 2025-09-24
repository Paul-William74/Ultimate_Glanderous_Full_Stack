package com.Ecommerce.demo.Model.Product;

import com.Ecommerce.demo.Exception.Enum.JewelleryTyeDoesNotExistException;
import com.Ecommerce.demo.Exception.Enum.MaterialDoesNotExistException;
import lombok.Getter;

import java.util.Arrays;

@Getter
public enum JEWELERY_TYPE {

    RING("Ring"), //done
    NECKLACE("Necklace"),
    BRACELET("Bracelet"),//done
    EARRINGS("Earring"),
    ANKLET("Anklet"),
    ARMLETS("Armlets"),
    CUFF_LINK("Cuff Link");

    private final String type;

    JEWELERY_TYPE(String type) {
        this.type = type;
    }

    public static JEWELERY_TYPE  getJewelleryTypeFromLabel(String label) throws JewelleryTyeDoesNotExistException {
        return Arrays.stream(JEWELERY_TYPE.values())
                .filter( material -> material.getType().equalsIgnoreCase(label))
                .findFirst()
                .orElseThrow(() -> new JewelleryTyeDoesNotExistException(STR."Jewellery Type: \{label} Does not Exist"));
    }
}
