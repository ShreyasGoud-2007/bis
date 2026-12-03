# BISConnect API Documentation

Base URL in development:
- Backend: `http://localhost:5000/api`
- Frontend proxy: `/api`

## Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Health status |
| GET | `/api/products` | Product list |
| GET | `/api/products/categories` | Product categories |
| GET | `/api/products/search?q=fan` | Product search |
| GET | `/api/products/:id` | Product detail |
| GET | `/api/standards` | Standards list |
| GET | `/api/standards/search?q=IS` | Standards search |
| GET | `/api/standards/:id` | Standard detail |
| GET | `/api/testing` | Testing requirements |
| GET | `/api/testing/:id` | Testing requirement detail |
| GET | `/api/certification` | Certification records |
| GET | `/api/certification/:id` | Certification detail |
| GET | `/api/documents` | Document records |
| GET | `/api/documents/:id` | Document detail |
| GET | `/api/laboratories` | Laboratory list |
| GET | `/api/laboratories/search?q=CPRI` | Laboratory search |
| GET | `/api/laboratories/:id` | Laboratory detail |

## Response Shape

```json
{
  "success": true,
  "data": [],
  "meta": {
    "total": 0,
    "page": 1,
    "limit": 20
  }
}
```

Verified live record counts were: 7 products, 10 standards, 5 certifications, 7 testing requirements, 10 documents, 6 laboratories, and 8 categories.
