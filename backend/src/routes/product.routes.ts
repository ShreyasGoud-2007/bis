import { Router } from 'express';
import * as ctrl from '../controllers/product.controller';
import { rateLimit } from '../middleware/rateLimit';

const router = Router();

// Gemini-backed search burns API quota — 20 requests per minute per IP.
router.get('/categories', ctrl.listCategories);
router.get('/search', rateLimit({ windowMs: 60_000, max: 20 }), ctrl.searchProducts);
router.get('/', ctrl.listProducts);
router.get('/:id', ctrl.getProduct);

export default router;
