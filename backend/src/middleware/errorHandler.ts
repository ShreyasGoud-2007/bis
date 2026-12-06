import { Request, Response, NextFunction } from 'express';
import { env } from '../config/env';

export class AppError extends Error {
  public statusCode: number;
  public isOperational: boolean;

  constructor(message: string, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof AppError) {
    if (env.NODE_ENV === 'development') {
      console.error('AppError:', err.stack ?? err.message);
    }
    res.status(err.statusCode).json({
      success: false,
      error: err.message,
    });
    return;
  }

  if (env.NODE_ENV === 'development') {
    console.error('Unhandled error:', err.stack ?? err);
  } else {
    console.error('Unhandled error:', err);
  }
  res.status(500).json({
    success: false,
    error:
      env.NODE_ENV === 'development'
        ? err.message
        : 'Internal server error',
  });
}
