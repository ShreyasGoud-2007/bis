# BISConnect – Compliance Hub

A centralized BIS Standards Identification and Compliance Assistance System for Indian industries, MSMEs, manufacturers, importers, and startups.

> ⚠️ **All data in this application is for DEMONSTRATION purposes only.**
> Always verify compliance requirements at [bis.gov.in](https://www.bis.gov.in/) and [services.bis.gov.in](https://www.services.bis.gov.in/).

---

## Technology Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui (Radix UI), React Router v6, TanStack React Query |
| Backend | Node.js, Express.js, TypeScript |
| Database | SQLite, Prisma ORM |
| Validation | Zod |

---

## Project Structure

```
BISConnect/
├── frontend/           React + Vite app
│   └── src/
│       ├── components/ Shared UI components
│       ├── pages/      Route-level page components
│       ├── layouts/    Navbar, Footer, MainLayout
│       ├── hooks/      React Query hooks
│       ├── services/   Axios API client
│       ├── types/      TypeScript interfaces
│       └── styles/     Global CSS
├── backend/            Express API server
│   └── src/
│       ├── controllers/
│       ├── routes/
│       ├── services/
│       ├── middleware/
│       ├── config/
│       └── database/   Prisma seed
│   └── prisma/         Prisma schema
├── database/           Reference SQL files
├── .env.example
└── README.md
```

---

## Prerequisites

- Node.js v18+
- npm v9+
- **No PostgreSQL required** – uses SQLite (file-based, zero-config)

---

## Quick Start (Windows)

### Option A – One-click launchers

1. **Install dependencies** – double-click `install.bat`
2. **Set up database** – double-click `db-setup2.bat`
3. **Start servers** – double-click `dev.bat`

### Option B – Terminal

```bash
# 1. Install
cd BISConnect
npm install
cd backend && npm install && cd ..
cd frontend && npm install && cd ..

# 2. Set up database (SQLite – no PostgreSQL needed)
cd backend
npx prisma db push
npx ts-node --transpile-only src/database/seed.ts
cd ..

# 3. Start backend (Terminal 1)
cd backend
npx ts-node --transpile-only src/server.ts

# 4. Start frontend (Terminal 2)
cd frontend
npx vite --port 5173
```

Frontend: http://localhost:5173  
Backend API: http://localhost:5000/api

### Database

- **Local dev**: SQLite file at `backend/prisma/bisconnect.db` — no server needed
- **Configured database**: Keep `provider = "sqlite"` in `backend/prisma/schema.prisma` and use the local SQLite `DATABASE_URL`.

---

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/health | Health check |
| GET | /api/products | List products |
| GET | /api/products/search?q= | Search products |
| GET | /api/products/categories | List categories |
| GET | /api/products/:id | Product detail |
| GET | /api/standards | List standards |
| GET | /api/standards/search?q= | Search standards |
| GET | /api/standards/:id | Standard detail |
| GET | /api/laboratories | List laboratories |
| GET | /api/laboratories/search?q= | Search labs |
| GET | /api/laboratories/:id | Lab detail |
| GET | /api/testing | List testing requirements |
| GET | /api/testing/:id | Testing detail |
| GET | /api/certification | List certifications |
| GET | /api/certification/:id | Certification detail |
| GET | /api/documents | List documents |
| GET | /api/documents/:id | Document detail |

**Response format:**
```json
{
  "success": true,
  "data": [],
  "meta": { "total": 0, "page": 1, "limit": 12 }
}
```

---

## Production Build

```bash
# Backend
cd backend && npm run build

# Frontend
cd frontend && npm run build
```

---

## Pages

| Route | Page |
|-------|------|
| / | Home – hero, search, features, how it works |
| /products | Product search with category filters |
| /products/:id | Product detail with standards, certification, testing, documents tabs |
| /standards | Browse IS standards with status filters |
| /standards/:id | Standard detail with linked products |
| /testing | Testing requirements across all products |
| /certification | Certification schemes and guidance |
| /documents | Interactive document checklist with progress tracking |
| /laboratories | Laboratory finder with state filters |
| /about | Project objective, features, official BIS resources |

---

## Data Disclaimer

All product, standards, laboratory, and certification data in this application is marked with **Demo Data** status and is for demonstration and reference purposes only.

This system does not certify any product as BIS-compliant. Never use this data to make binding compliance decisions without verification from official BIS sources.

**Official BIS Sources:**
- https://www.bis.gov.in/
- https://www.services.bis.gov.in/
- https://www.biscare.in/

---

## Environment Configuration

Copy the safe example files when setting up a local environment:

- `BISConnect/.env.example`
- `BISConnect/backend/.env.example`
- `BISConnect/frontend/.env.example`

Use SQLite in development:

```text
DATABASE_URL="file:./prisma/bisconnect.db"
```

For the frontend, use `/api` when running through the Vite proxy:

```text
VITE_API_BASE_URL=/api
```

Never commit real `.env` files or credentials.

## Database Setup

```bash
cd backend
npx prisma db push
npx ts-node --transpile-only src/database/seed.ts
```

The database is located at `backend/prisma/bisconnect.db`.

## Testing

```bash
# From the BISConnect root
npm run build

# Direct type checks
cd frontend && npx tsc --noEmit
cd ../backend && npx tsc --noEmit
```
