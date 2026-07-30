# Problem Statement

## 1. Title

Second-Hand Electronics Platform

---

## 2. Domain

E-Commerce / Marketplace

---

## 3. Who is the user? (2–3 user types, with roles)

### Buyer
- Browse available second-hand electronic products.
- Search and filter products by category, brand, condition, and price.
- Purchase products and track order status.

### Seller
- Register and manage their profile.
- List used electronic products for sale.
- Update product details, pricing, and availability.
- Manage incoming orders.

### Admin
- Manage users and product listings.
- Verify and approve products before publishing.
- Monitor transactions.
- Remove fraudulent or inappropriate listings.
- Generate reports and analytics.

---

## 4. What problem are we solving?

Many people own electronic devices such as laptops, smartphones, tablets, and accessories that they no longer use but still have resale value. Existing social media marketplaces often lack product verification, secure management, and organized listings, making it difficult for buyers to trust sellers.

This platform provides a dedicated marketplace where verified sellers can list second-hand electronic products and buyers can easily search, compare, and purchase them. The system improves transparency through product approval, structured listings, and user account management.

---

## 5. Proposed Solution

The application will provide:

- User Registration and Login
- JWT-Based Authentication
- Buyer and Seller Dashboards
- Product Listing Management
- Product Search and Filters
- Category Management
- Product Approval by Admin
- Shopping Cart
- Order Management
- Wishlist
- Product Reviews and Ratings
- User Profile Management
- Sales Dashboard
- REST API Integration
- Responsive User Interface

Future AI Enhancement:
- AI-based product price recommendation.
- AI-powered product recommendation system.
- AI fraud detection for suspicious listings.

---

## 6. Core Entities / Database Tables

1. Users
2. Roles
3. Products
4. Categories
5. Orders
6. Order_Items
7. Reviews
8. Wishlist
9. Product_Images
10. Payments

---

## 7. User Roles & Permissions

### Admin

- Manage users.
- Approve or reject product listings.
- Manage product categories.
- Monitor orders.
- Remove fake listings.
- View reports and analytics.

### Seller

- Add products.
- Edit product details.
- Delete products.
- View received orders.
- Update product availability.

### Buyer

- Register and login.
- Browse products.
- Search and filter products.
- Add items to wishlist.
- Place orders.
- Write reviews and ratings.
- Track order history.

---

## 8. Success Criteria

- A new user should be able to register within one minute.
- Sellers should successfully publish a product after admin approval.
- Buyers should find products using search and filters within a few seconds.
- Orders should be placed successfully without data loss.
- Admin should manage users and products efficiently through the dashboard.

---

## 9. Out of Scope

The following features are excluded from the initial version:

- Online payment gateway integration
- Live chat between buyers and sellers
- Mobile application
- Product delivery tracking
- Auction/Bidding system
- International shipping
- Multi-language support

---

## 10. Chosen Track

### Backend
- Java 17
- Spring Boot 3
- Spring Security
- JWT Authentication
- Spring Data JPA
- Hibernate

### Frontend
- React.js
- Bootstrap / Tailwind CSS
- Axios

### Database
- MySQL 8

### API Documentation
- Swagger (OpenAPI)

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: Railway MySQL

### Version Control
- Git & GitHub