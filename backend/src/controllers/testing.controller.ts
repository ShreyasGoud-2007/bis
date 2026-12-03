import { Request, Response, NextFunction } from 'express';
import * as testingService from '../services/testing.service';
import { AppError } from '../middleware/errorHandler';

export async function listTesting(req: Request, res: Response, next: NextFunction) {
  try {
    const page = Math.max(1, parseInt(String(req.query.page ?? '1'), 10));
    const limit = Math.min(50, Math.max(1, parseInt(String(req.query.limit ?? '12'), 10)));
    const productId = req.query.productId as string | undefined;

    const result = await testingService.getAllTesting({ page, limit, productId });
    res.json({ success: true, data: result.items, meta: { total: result.total, page, limit } });
  } catch (err) {
    next(err);
  }
}

export async function getTesting(req: Request, res: Response, next: NextFunction) {
  try {
    const item = await testingService.getTestingById(req.params.id);
    if (!item) return next(new AppError('Testing requirement not found', 404));
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
}
