import { Request, Response, NextFunction } from 'express';
import * as productService from '../services/product.service';
import { AppError } from '../middleware/errorHandler';

export async function listProducts(req: Request, res: Response, next: NextFunction) {
  try {
    const page = Math.max(1, parseInt(String(req.query.page ?? '1'), 10));
    const limit = Math.min(50, Math.max(1, parseInt(String(req.query.limit ?? '12'), 10)));
    const category = req.query.category as string | undefined;

    const result = await productService.getAllProducts({ page, limit, category });
    res.json({ success: true, data: result.products, meta: { total: result.total, page, limit } });
  } catch (err) {
    next(err);
  }
}

export async function getProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const product = await productService.getProductById(req.params.id);
    if (!product) return next(new AppError('Product not found', 404));
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
}

export async function searchProducts(req: Request, res: Response, next: NextFunction) {
  try {
    const q = String(req.query.q ?? '').trim();
    if (!q) {
      res.json({ success: true, data: [], meta: { query: q, total: 0, source: 'database' } });
      return;
    }
    const { products, source } = await productService.searchProducts(q);
    res.json({ success: true, data: products, meta: { query: q, total: products.length, source } });
  } catch (err) {
    next(err);
  }
}

export async function listCategories(req: Request, res: Response, next: NextFunction) {
  try {
    const categories = await productService.getCategories();
    res.json({ success: true, data: categories });
  } catch (err) {
    next(err);
  }
}
