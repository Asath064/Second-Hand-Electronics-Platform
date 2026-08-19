# Architecture

```text
React/Vite Frontend
        |
        | HTTP/JSON
        v
Spring Boot REST API
        |
        v
Service Layer
        |
        v
Spring Data JPA Repository
        |
        v
MySQL Database (WAMP)
second_hand_electronics_db
```

## Layer Responsibilities

- `controller`: REST endpoints and HTTP handling.
- `service`: application/business logic.
- `repository`: database access through Spring Data JPA.
- `model`: JPA entity mapped to MySQL tables.
- `exception`: centralized API error handling.
- `config`: CORS configuration.
- `frontend/services`: Axios API communication.
- `frontend/components`: reusable UI pieces.
- `frontend/pages`: page-level UI.
