import { Request, Response, NextFunction } from 'express';
import * as labService from '../services/laboratory.service';
import { AppError } from '../middleware/errorHandler';

export async function listLaboratories(req: Request, res: Response, next: NextFunction) {
  try {
    const page = Math.max(1, parseInt(String(req.query.page ?? '1'), 10));
    const limit = Math.min(50, Math.max(1, parseInt(String(req.query.limit ?? '12'), 10)));
    const city = req.query.city as string | undefined;
    const state = req.query.state as string | undefined;

    const result = await labService.getAllLaboratories({ page, limit, city, state });
    res.json({ success: true, data: result.laboratories, meta: { total: result.total, page, limit } });
  } catch (err) {
    next(err);
  }
}

export async function getLaboratory(req: Request, res: Response, next: NextFunction) {
  try {
    const lab = await labService.getLaboratoryById(req.params.id);
    if (!lab) return next(new AppError('Laboratory not found', 404));
    res.json({ success: true, data: lab });
  } catch (err) {
    next(err);
  }
}

export async function searchLaboratories(req: Request, res: Response, next: NextFunction) {
  try {
    const q = String(req.query.q ?? '').trim();
    if (!q) {
      res.json({ success: true, data: [], meta: { query: q } });
      return;
    }
    const labs = await labService.searchLaboratories(q);
    res.json({ success: true, data: labs, meta: { query: q, total: labs.length } });
  } catch (err) {
    next(err);
  }
}
