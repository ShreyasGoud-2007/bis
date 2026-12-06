import { Request, Response, NextFunction } from 'express';
import { AppError } from './errorHandler';

interface Options {
  windowMs?: number;
  max?: number;
}

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

/**
 * Simple in-memory fixed-window rate limiter (per IP).
 * Sufficient for a single-process dev/demo server; swap for a
 * shared store (e.g. Redis) if the app is ever scaled horizontally.
 */
export function rateLimit({ windowMs = 60_000, max = 20 }: Options = {}) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const key = req.ip ?? req.socket.remoteAddress ?? 'unknown';
    const now = Date.now();

    let bucket = buckets.get(key);
    if (!bucket || bucket.resetAt <= now) {
      bucket = { count: 0, resetAt: now + windowMs };
      buckets.set(key, bucket);
    }

    bucket.count += 1;

    if (bucket.count > max) {
      const retryAfterSec = Math.ceil((bucket.resetAt - now) / 1000);
      next(
        new AppError(
          `Too many search requests. Limit is ${max} per ${Math.round(windowMs / 1000)}s. Try again in ${retryAfterSec}s.`,
          429,
        ),
      );
      return;
    }

    // Opportunistic cleanup of expired buckets
    if (buckets.size > 1000) {
      for (const [k, b] of buckets) {
        if (b.resetAt <= now) buckets.delete(k);
      }
    }

    next();
  };
}
