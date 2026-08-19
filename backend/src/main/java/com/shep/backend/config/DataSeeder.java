package com.shep.backend.config;

import com.shep.backend.model.Product;
import com.shep.backend.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedProducts(ProductRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.save(new Product(
                        "iPhone 13",
                        "Used iPhone 13 in good working condition.",
                        35000.0,
                        "Used"
                ));

                repository.save(new Product(
                        "Dell Laptop",
                        "Dell laptop suitable for study and development.",
                        28000.0,
                        "Like New"
                ));
            }
        };
    }
}
