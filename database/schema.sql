-- BISConnect Database Schema (reference copy – authoritative schema is managed by Prisma)
-- Run `npm run db:migrate` in the backend directory to apply migrations via Prisma.

-- Create database (run as superuser if needed):
-- CREATE DATABASE bisconnect_db;
-- CREATE USER bisconnect_user WITH ENCRYPTED PASSWORD 'your_password';
-- GRANT ALL PRIVILEGES ON DATABASE bisconnect_db TO bisconnect_user;

-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Enums
CREATE TYPE "VerificationStatus" AS ENUM ('VERIFIED', 'UNVERIFIED', 'DEMO');
CREATE TYPE "StandardStatus" AS ENUM ('ACTIVE', 'WITHDRAWN', 'UNDER_REVISION');
CREATE TYPE "CertificationScheme" AS ENUM ('ISI_MARK', 'CRS', 'FMCS', 'ECO_MARK', 'HALLMARK', 'OTHER');
CREATE TYPE "CertApplicability" AS ENUM ('MANDATORY', 'VOLUNTARY', 'NOT_APPLICABLE', 'UNVERIFIED');
CREATE TYPE "DocumentCategory" AS ENUM ('IDENTITY', 'BUSINESS', 'TECHNICAL', 'TESTING', 'FACILITY', 'OTHER');

-- Tables follow Prisma migrations. See backend/prisma/schema.prisma for the full model.
