# BISConnect Database Documentation

## Database
- Provider: SQLite
- ORM: Prisma
- File: `backend/prisma/bisconnect.db`
- Configuration: `DATABASE_URL="file:./prisma/bisconnect.db"`

## Core Models
- Category
- Product
- Standard
- ProductStandard
- TestingRequirement
- Certification
- Document
- ProductDocument
- Laboratory
- LabTesting
- DataSource
- VerificationRecord

## Live Record Counts
The read-only database inspection found:

| Table | Records |
|---|---:|
| categories | 8 |
| products | 7 |
| standards | 10 |
| product_standards | 9 |
| testing_requirements | 7 |
| certifications | 5 |
| documents | 10 |
| product_documents | 70 |
| laboratories | 6 |
| lab_testings | 7 |
| data_sources | 2 |
| verification_records | 0 |

No database records or migration contents were changed.
