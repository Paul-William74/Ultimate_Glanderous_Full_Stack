package com.Ecommerce.demo.Exception.Enum;

public final class MetricCardDoesNotExistException extends RuntimeException {
    public MetricCardDoesNotExistException(String message) {
        super(message);
    }
}
