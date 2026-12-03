import { Request, Response, NextFunction } from 'express';
import * as standardService from '../services/standard.service';
import { AppError } from '../middleware/errorHandler';

export async function listStandards(req: Request, res: Response, next: NextFunction) {
  try {
    const page = Math.max(1, parseInt(String(req.query.page ?? '1'), 10));
    const limit = Math.min(50, Math.max(1, parseInt(String(req.query.limit ?? '12'), 10)));
    const status = req.query.status as string | undefined;

    const result = await standardService.getAllStandards({ page, limit, status });
    res.json({ success: true, data: result.standards, meta: { total: result.total, page, limit } });
  } catch (err) {
    next(err);
  }
}

export async function getStandard(req: Request, res: Response, next: NextFunction) {
  try {
    const standard = await standardService.getStandardById(req.params.id);
    if (!standard) return next(new AppError('Standard not found', 404));
    res.json({ success: true, data: standard });
  } catch (err) {
    next(err);
  }
}

export async function searchStandards(req: Request, res: Response, next: NextFunction) {
  try {
    const q = String(req.query.q ?? '').trim();
    if (!q) {
      res.json({ success: true, data: [], meta: { query: q } });
      return;
    }
    const standards = await standardService.searchStandards(q);
    res.json({ success: true, data: standards, meta: { query: q, total: standards.length } });
  } catch (err) {
    next(err);
  }
}
