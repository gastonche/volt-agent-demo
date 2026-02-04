import type { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'crypto';

/**
 * Attach a unique request ID for tracing and logging.
 */
export function requestId(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  req.requestId = req.headers['x-request-id'] as string | undefined ?? randomUUID();
  req.startTime = Date.now();
  next();
}
