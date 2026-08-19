# Second-Hand Electronics Platform

A clean full-stack capstone project for listing and managing second-hand electronic products.

## Technology Stack
- Backend: Java 17, Spring Boot 3.4.7, Spring Data JPA, Hibernate
- Database: MySQL (WAMP Server)
- Frontend: React 19 + Vite + Axios + Bootstrap
- Build: Maven + npm

## Project Structure

```text
Second-Hand-Electronics-Platform/
├── backend/
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/secondhand/
│       │   ├── SecondHandApplication.java
│       │   ├── config/
│       │   ├── controller/
│       │   ├── dto/
│       │   ├── exception/
│       │   ├── model/
│       │   ├── repository/
│       │   └── service/
│       └── resources/application.properties
├── database/
│   ├── 01_create_database.sql
│   └── 02_sample_products.sql
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
├── docs/
│   ├── ARCHITECTURE.md
│   └── API.md
└── .gitignore
```

## Database

The application uses a dedicated database named `second_hand_electronics_db`.
It does **not** modify or replace your other WAMP databases.

Default local connection:
`jdbc:mysql://localhost:3306/second_hand_electronics_db`

Default WAMP/XAMPP-style local MySQL user:
- Username: `root`
- Password: empty

If your MySQL root account has a password, change `spring.datasource.password` in `backend/src/main/resources/application.properties`.

## Run Order

### 1. Start WAMP
Start WAMP and make sure the MySQL service is green/running.

### 2. Create the new database
Open phpMyAdmin and import:
`database/01_create_database.sql`

Then optionally import:
`database/02_sample_products.sql`

### 3. Run backend

```bash
cd backend
mvn clean spring-boot:run
```

Backend:
`http://localhost:8080`

Products API:
`http://localhost:8080/api/products`

### 4. Run frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend:
`http://localhost:5173`

## Important

Do not change the database name to your existing database unless you intentionally want both projects to share the same tables. Keeping a separate database is the safer architecture.

## Main API

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/products | Get all products |
| GET | /api/products/{id} | Get one product |
| POST | /api/products | Add product |
| PUT | /api/products/{id} | Update product |
| DELETE | /api/products/{id} | Delete product |
| GET | /api/products/search?keyword=phone | Search products |

## Git Commit Plan

```text
chore: create clean project structure
feat(database): add mysql schema
feat(backend): configure spring data jpa
feat(backend): add product crud api
feat(frontend): add product listing
feat(frontend): add product management form
docs: add setup and api documentation
```
