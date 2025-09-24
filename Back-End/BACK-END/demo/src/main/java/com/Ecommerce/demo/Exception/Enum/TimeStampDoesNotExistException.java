package com.Ecommerce.demo.Exception.Enum;

public final class TimeStampDoesNotExistException extends RuntimeException {
    public TimeStampDoesNotExistException(String message) {
        super(message);
    }
}
