package com.Ecommerce.demo.Exception.Enum;

public final class CartTimeStampDoesNotExistException extends RuntimeException {
    public CartTimeStampDoesNotExistException(String message) {
        super(message);
    }
}
