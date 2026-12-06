# BISConnect API Documentation

Base URL in development:
- Backend: `http://localhost:5001/api`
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

Product search responses use the standard wrapper below. `meta.source` is `"gemini"` when Gemini answered and `"database"` when the database answered.

```json
{
  "success": true,
  "data": [
    {
      "id": "ai-ceiling-fan",
      "name": "Ceiling Fan",
      "description": "AI-generated product description",
      "verificationStatus": "UNVERIFIED",
      "aiConfidence": "medium"
    }
  ],
  "meta": {
    "query": "ceiling fan",
    "total": 1,
    "source": "gemini"
  }
}
```

Verified live record counts were: 7 products, 10 standards, 5 certifications, 7 testing requirements, 10 documents, 6 laboratories, and 8 categories.

## Gemini product search

Configure these optional variables in `backend/.env`:

```text
GEMINI_API_KEY=your-google-ai-studio-api-key
GEMINI_MODEL=gemini-3.8-flash
```

The key is server-side only and must never be exposed through frontend environment variables or browser requests. With a configured key, `GET /api/products/search?q=...` calls Gemini first. If the key is empty or the Gemini request fails, the endpoint searches SQLite instead. Gemini answers, including a no-product answer, use `meta.source: "gemini"`; fallback results use `"database"`. Search is rate-limited to 20 requests per minute per IP.

Successful Gemini output is mapped to the frontend Product shape and marked `UNVERIFIED`. The response also includes `aiConfidence` (`high`, `medium`, or `low`). Results are cached in memory by normalized query for 24 hours. Generated product details can be loaded by their generated ID while their cache entry is active; a process restart clears this cache.

Gemini does not provide laboratory names. For each generated testing requirement, the backend finds up to three labs by matching test/product keywords against capability data in the SQLite `Laboratory` table. Those lab records are mock/demo data, not official endorsements.

AI-generated product identification, descriptions, standards, certification applicability, testing requirements, and documents may be inaccurate or incomplete. Confidence is not verification. Confirm all compliance obligations with official BIS sources before acting on the information.
