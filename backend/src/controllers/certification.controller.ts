import { Request, Response, NextFunction } from 'express';
import * as certService from '../services/certification.service';
import { AppError } from '../middleware/errorHandler';

export async function listCertifications(req: Request, res: Response, next: NextFunction) {
  try {
    const page = Math.max(1, parseInt(String(req.query.page ?? '1'), 10));
    const limit = Math.min(50, Math.max(1, parseInt(String(req.query.limit ?? '12'), 10)));
    const scheme = req.query.scheme as string | undefined;
    const applicability = req.query.applicability as string | undefined;

    const result = await certService.getAllCertifications({ page, limit, scheme, applicability });
    res.json({ success: true, data: result.items, meta: { total: result.total, page, limit } });
  } catch (err) {
    next(err);
  }
}

export async function getCertification(req: Request, res: Response, next: NextFunction) {
  try {
    const item = await certService.getCertificationById(req.params.id);
    if (!item) return next(new AppError('Certification not found', 404));
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
}
