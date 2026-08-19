USE second_hand_electronics_db;

INSERT INTO products
(name, category, brand, product_condition, price, description, seller_name, location, image_url)
VALUES
('iPhone 13', 'Mobile', 'Apple', 'Good', 35000.00,
 '128GB used iPhone in good working condition.', 'Demo Seller', 'Chennai',
 'https://images.unsplash.com/photo-1592286927505-2fd0e6f5e1c4?auto=format&fit=crop&w=800&q=80'),
('Inspiron Laptop', 'Laptop', 'Dell', 'Very Good', 28000.00,
 'Reliable laptop suitable for students and office work.', 'Demo Seller', 'Trichy',
 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80'),
('Bluetooth Speaker', 'Audio', 'JBL', 'Good', 2500.00,
 'Portable speaker with clear audio output.', 'Demo Seller', 'Madurai',
 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80');
