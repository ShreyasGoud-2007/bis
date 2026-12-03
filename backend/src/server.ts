import express from 'express';
import cors from 'cors';
import { env } from './config/env';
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
app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    data: {
      status: 'ok',
      timestamp: new Date().toISOString(),
      version: '1.0.0',
      environment: env.NODE_ENV,
    },
  });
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
app.listen(env.PORT, () => {
  console.log(`\n🚀 BISConnect API running on http://localhost:${env.PORT}`);
  console.log(`   Health: http://localhost:${env.PORT}/api/health\n`);
});

export default app;
