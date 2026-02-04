import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../types/errors';

/**
 * 404 handler for unmatched routes.
 */
export function notFound(
  _req: Request,
  _res: Response,
  next: NextFunction
): void {
  next(new AppError(404, 'Not Found', 'NOT_FOUND'));
}
