import type { Request, Response, NextFunction } from 'express';
import { env } from '../config/env';
import { isAppError } from '../types/errors';

/**
 * Central error handler. Maps AppError to status/message; hides stack in production.
 */
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const statusCode = isAppError(err) ? err.statusCode : 500;
  const message =
    isAppError(err) ? err.message : 'Internal Server Error';
  const code = isAppError(err) ? err.code : undefined;

  if (!isAppError(err) && env.isDevelopment) {
    console.error(err);
  }

  res.status(statusCode).json({
    error: {
      message,
      ...(code && { code }),
      ...(env.isDevelopment && err instanceof Error && { stack: err.stack }),
    },
    requestId: _req.requestId,
  });
}
