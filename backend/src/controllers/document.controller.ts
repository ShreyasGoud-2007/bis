import { Request, Response, NextFunction } from 'express';
import * as documentService from '../services/document.service';
import { AppError } from '../middleware/errorHandler';

export async function listDocuments(req: Request, res: Response, next: NextFunction) {
  try {
    const page = Math.max(1, parseInt(String(req.query.page ?? '1'), 10));
    const limit = Math.min(50, Math.max(1, parseInt(String(req.query.limit ?? '50'), 10)));
    const category = req.query.category as string | undefined;

    const result = await documentService.getAllDocuments({ page, limit, category });
    res.json({ success: true, data: result.items, meta: { total: result.total, page, limit } });
  } catch (err) {
    next(err);
  }
}

export async function getDocument(req: Request, res: Response, next: NextFunction) {
  try {
    const item = await documentService.getDocumentById(req.params.id);
    if (!item) return next(new AppError('Document not found', 404));
    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
}
