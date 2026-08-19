package com.secondhand.service;

import com.secondhand.exception.ResourceNotFoundException;
import com.secondhand.model.Product;
import com.secondhand.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    private final ProductRepository repository;

    public ProductService(ProductRepository repository) {
        this.repository = repository;
    }

    public List<Product> getAll(String keyword) {
        if (keyword == null || keyword.isBlank()) {
            return repository.findAll();
        }
        return repository.search(keyword.trim());
    }

    public Product getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + id));
    }

    public Product create(Product product) {
        product.setId(null);
        return repository.save(product);
    }

    public Product update(Long id, Product incoming) {
        Product existing = getById(id);

        existing.setName(incoming.getName());
        existing.setCategory(incoming.getCategory());
        existing.setBrand(incoming.getBrand());
        existing.setCondition(incoming.getCondition());
        existing.setPrice(incoming.getPrice());
        existing.setDescription(incoming.getDescription());
        existing.setSellerName(incoming.getSellerName());
        existing.setLocation(incoming.getLocation());
        existing.setImageUrl(incoming.getImageUrl());

        return repository.save(existing);
    }

    public void delete(Long id) {
        Product existing = getById(id);
        repository.delete(existing);
    }
}
