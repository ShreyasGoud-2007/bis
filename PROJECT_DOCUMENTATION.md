# BISConnect Project Documentation

## Overview
BISConnect is a React and Express compliance-reference demonstration for browsing products, Indian Standards, certifications, testing requirements, documents, and testing laboratories.

## Architecture
- Frontend: React 18, TypeScript, Vite, React Router, TanStack Query, Tailwind CSS.
- Backend: Express, TypeScript, Zod validation.
- Database: SQLite through Prisma.
- Integration: Axios calls `/api`; Vite proxies development requests to the backend.

## Runtime Structure
- `frontend/src/pages`: route-level pages.
- `frontend/src/components`: shared and reusable UI.
- `frontend/src/hooks`: React Query hooks.
- `frontend/src/services/api.ts`: Axios API client.
- `backend/src/routes`: Express routes.
- `backend/src/controllers`: HTTP request handling.
- `backend/src/services`: Prisma/database operations.
- `backend/prisma/schema.prisma`: SQLite data model.
- `backend/prisma/bisconnect.db`: existing demonstration database.

## Data Integrity
All information is demonstration data. Official applicability and laboratory recognition must be verified through BIS sources. The SQLite database and records were not modified during this QA or documentation pass.
