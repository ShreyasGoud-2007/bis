import dotenv from 'dotenv';

// Capture the ambient (OS-level) value before dotenv touches process.env,
// so we can warn when it disagrees with backend/.env.
const ambientDatabaseUrl = process.env.DATABASE_URL;

// In development, let backend/.env win over ambient (e.g. stale user-scope)
// environment variables, which would otherwise silently override the file.
// In production, real environment variables (PaaS-injected) take priority.
const isProduction = process.env.NODE_ENV === 'production';
dotenv.config({ override: !isProduction });

if (
  !isProduction &&
  ambientDatabaseUrl &&
  process.env.DATABASE_URL &&
  ambientDatabaseUrl !== process.env.DATABASE_URL
) {
  console.warn(
    `⚠️  An ambient DATABASE_URL environment variable ("${ambientDatabaseUrl}") was set ` +
    `but backend/.env takes priority in development. Using "${process.env.DATABASE_URL}".\n` +
    '   Remove the OS-level variable if this is unexpected (e.g. Windows: System Properties → Environment Variables).\n',
  );
}

const databaseUrl = process.env.DATABASE_URL ?? '';

if (!databaseUrl.trim()) {
  throw new Error(
    '\n❌ Missing DATABASE_URL environment variable.\n' +
    '   The backend cannot start without a database connection string.\n\n' +
    '   Fix: copy backend/.env.example to backend/.env and set DATABASE_URL, e.g.\n' +
    '   DATABASE_URL="file:./bisconnect.db"\n' +
    '   (relative SQLite paths resolve against backend/prisma/schema.prisma)\n',
  );
}

export const env = {
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  PORT: parseInt(process.env.PORT ?? '5001', 10),
  DATABASE_URL: databaseUrl,
  CORS_ORIGINS: (process.env.CORS_ORIGINS ?? 'http://localhost:5173').split(',').map(o => o.trim()),
  // Gemini — never log GEMINI_API_KEY anywhere.
  GEMINI_API_KEY: process.env.GEMINI_API_KEY ?? '',
  GEMINI_MODEL: process.env.GEMINI_MODEL ?? 'gemini-3.8-flash',
};
