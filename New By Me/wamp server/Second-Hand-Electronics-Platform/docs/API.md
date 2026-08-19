# API Documentation

Base URL: `http://localhost:8080/api/products`

## Get all

`GET /api/products`

Optional search:

`GET /api/products?keyword=laptop`

## Get one

`GET /api/products/1`

## Create

`POST /api/products`

Example JSON:

```json
{
  "name": "Samsung Phone",
  "category": "Mobile",
  "brand": "Samsung",
  "condition": "Good",
  "price": 12000,
  "description": "Used phone in working condition",
  "sellerName": "Asath",
  "location": "Chennai",
  "imageUrl": ""
}
```

## Update

`PUT /api/products/1`

Use the same JSON structure as create.

## Delete

`DELETE /api/products/1`
