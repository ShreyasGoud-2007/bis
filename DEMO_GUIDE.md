# BISConnect Demonstration Guide

## Overview
BISConnect is a compliance-assistance demonstration covering product identification, standards, certification guidance, testing, documents, and laboratory discovery. All displayed data is demonstration data and must be verified against official BIS sources.

## Demonstration Sequence

1. Open `http://localhost:5173/`.
2. Explain the homepage and demonstration disclaimer.
3. Search for `fan` and open Product Search.
4. Show one expected result: Ceiling Fan.
5. Open Ceiling Fan and demonstrate Standards, Certification, Testing, and Documents tabs.
6. Open Standards and search for `IS`; expect 10 results.
7. Open IS 1860, then its linked Ceiling Fan record.
8. Open Certification Guidance and show the ISI Mark and applicability filters.
9. Open Testing Requirements and show the 7 API records.
10. Open Document Checklist, check a document, then reset it.
11. Open Laboratories and filter Karnataka; expect 1 result for CPRI.
12. Open CPRI details and confirm the BIS verification disclaimer.
13. Open About and the official resources.
14. Open an unknown URL, such as `/this-route-does-not-exist`, and show the 404 page.

## Verified Sample Searches

| Search | Page | Expected result |
|---|---|---|
| `fan` | Products | 1 — Ceiling Fan |
| `IS` | Standards | 10 standards |
| `CPRI` | Laboratories | Central Power Research Institute |

Other actual category example: `Electronics & Electrical` returns 3 products.

## API Demonstration
- `/api/health`
- `/api/products`
- `/api/standards`
- `/api/certification`
- `/api/laboratories`
- `/api/testing`
- `/api/documents`

## Presentation Outline
1. Introduction
2. Problem statement
3. Objectives
4. Proposed solution
5. Architecture
6. Technology stack
7. Key modules
8. Database design
9. Implementation
10. Live demonstration
11. Testing
12. Results
13. Limitations
14. Future scope
15. Conclusion

## Suggested Answers
- “Is this official BIS software?” — No. It is a demonstration reference tool.
- “Are the standards and laboratory details verified?” — No; relevant data is marked demonstration and should be rechecked officially.
- “Where is data stored?” — SQLite through Prisma.
- “How many records exist?” — 7 products, 10 standards, 5 certifications, 7 testing requirements, 10 documents, 6 laboratories.
