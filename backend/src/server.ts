import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { env } from './config/env';
import { prisma } from './config/database';
import { errorHandler } from './middleware/errorHandler';
import productRoutes from './routes/product.routes';
import standardRoutes from './routes/standard.routes';
import laboratoryRoutes from './routes/laboratory.routes';
import testingRoutes from './routes/testing.routes';
import certificationRoutes from './routes/certification.routes';
import documentRoutes from './routes/document.routes';

const app = express();

// ── Middleware ────────────────────────────────────────────────
app.use(cors({ origin: env.CORS_ORIGINS, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Health check ──────────────────────────────────────────────
app.get('/api/health', async (_req, res) => {
  try {
    const products = await prisma.product.count();
    res.json({
      success: true,
      data: {
        status: 'ok',
        database: 'ok',
        products,
        timestamp: new Date().toISOString(),
        version: '1.0.0',
        environment: env.NODE_ENV,
      },
    });
  } catch (err) {
    res.status(503).json({
      success: false,
      error: 'Database unavailable: the backend cannot reach the SQLite database. ' +
        'Check DATABASE_URL in backend/.env (relative paths resolve against backend/prisma/schema.prisma). ' +
        (err instanceof Error ? err.message : String(err)),
    });
  }
});

// ── Routes ────────────────────────────────────────────────────
app.use('/api/products', productRoutes);
app.use('/api/standards', standardRoutes);
app.use('/api/laboratories', laboratoryRoutes);
app.use('/api/testing', testingRoutes);
app.use('/api/certification', certificationRoutes);
app.use('/api/documents', documentRoutes);

// ── 404 ───────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ success: false, error: 'Route not found' });
});

// ── Error handler ─────────────────────────────────────────────
app.use(errorHandler);

// ── Start server ──────────────────────────────────────────────

/**
 * Resolve the absolute path of the SQLite file.
 * Prisma resolves relative `file:` URLs against the directory containing
 * schema.prisma (backend/prisma), NOT the backend root.
 */
function resolveSqlitePath(url: string): string {
  const rel = url.replace(/^file:/, '').replace(/^\/+/, '');
  if (path.isAbsolute(rel)) return rel;
  // relative URLs are anchored at backend/prisma (schema.prisma location)
  return path.resolve(process.cwd(), 'prisma', rel.replace(/^\.\//, ''));
}

const dbFile = resolveSqlitePath(env.DATABASE_URL);

app.listen(env.PORT, async () => {
  console.log(`\n🚀 BISConnect API running on http://localhost:${env.PORT}`);
  console.log(`   Health: http://localhost:${env.PORT}/api/health`);
  console.log(`   DATABASE_URL: ${env.DATABASE_URL}`);
  console.log(`   SQLite file (resolved): ${dbFile}`);
  console.log(`   SQLite file exists: ${fs.existsSync(dbFile) ? 'yes' : 'NO — check DATABASE_URL'}`);

  try {
    const products = await prisma.product.count();
    console.log(`   Database: ok, ${products} products`);
    if (products === 0) {
      console.warn(
        '\n⚠️  WARNING: The database is reachable but contains 0 products.\n' +
        '   Run the seed script to populate demo data:\n' +
        '     cd backend && npx ts-node --transpile-only src/database/seed.ts\n',
      );
    }
  } catch (err) {
    console.error(
      '\n❌ Database check failed at startup:\n' +
      `   ${err instanceof Error ? err.message : String(err)}\n` +
      '   The API is running but every database-backed endpoint will return errors.\n',
    );
  }
  console.log();
});

export default app;
