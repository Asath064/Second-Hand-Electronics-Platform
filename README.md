# Second-Hand Electronics Platform

Week-3 Java Full-Stack Capstone project.

## Project Structure

```text
Second-Hand-Electronics-Platform/
├── backend/
│   ├── pom.xml
│   └── src/
│       ├── main/
│       │   ├── java/com/shep/backend/
│       │   │   ├── BackendApplication.java
│       │   │   ├── config/
│       │   │   ├── controller/
│       │   │   ├── exception/
│       │   │   ├── model/
│       │   │   ├── repository/
│       │   │   ├── security/
│       │   │   └── service/
│       │   └── resources/application.properties
│       └── test/
├── frontend/
│   ├── package.json
│   └── src/
│       ├── App.jsx
│       └── main.jsx
├── docs/
├── .gitignore
└── README.md
```

## Technology

- Java 17
- Spring Boot 3.4.7
- Spring Data JPA
- Hibernate
- H2 local database for Week 3
- MySQL connector included for the future MySQL milestone
- React
- Vite
- Bootstrap
- Axios

## Backend

Open PowerShell:

```powershell
cd backend
mvn clean
mvn spring-boot:run
```

Backend:

```text
http://localhost:8080
```

Products API:

```text
GET    http://localhost:8080/api/products
GET    http://localhost:8080/api/products/{id}
POST   http://localhost:8080/api/products
PUT    http://localhost:8080/api/products/{id}
DELETE http://localhost:8080/api/products/{id}
```

H2 console:

```text
http://localhost:8080/h2-console
```

Use:

```text
JDBC URL: jdbc:h2:file:./data/secondhanddb
User: sa
Password: (empty)
```

## Frontend

Open a second PowerShell window:

```powershell
cd frontend
npm install
npm run dev
```

Frontend:

```text
http://localhost:5173
```

## Sample POST

```json
{
  "name": "Samsung Galaxy S22",
  "description": "Used phone in good condition",
  "price": 22000,
  "condition": "Used"
}
```

## Important

There is only **one Spring Boot entry point**:

```text
com.shep.backend.BackendApplication
```

The old duplicate `com.secondhand.SecondHandApplication` structure was removed.

## Suggested Git Commits

```text
fix(backend): remove duplicate spring boot application
feat(backend): add jpa product crud api
feat(frontend): connect product api
docs(readme): update week 3 structure
```

## Future Milestones

- MySQL production database
- User registration and login
- JWT authentication
- Product image upload
- Search and filtering
- Cart and orders
- Reviews
- JUnit tests
- GitHub Actions
- Deployment
