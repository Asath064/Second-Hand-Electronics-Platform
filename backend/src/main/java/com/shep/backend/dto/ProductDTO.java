package com.shep.backend.dto;

/**
 * Data Transfer Object for Product.
 * Used to control what data is exposed via the API,
 * separate from the internal Product entity.
 * Fields will be finalized when the Product module is built.
 */
public class ProductDTO {

    private Long id;
    private String name;
    private Double price;

    // Getters and setters will be added when this DTO is put to use

}
