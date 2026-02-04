import type { Request, Response } from 'express';

/**
 * Health check for load balancers and monitoring.
 */
export function getHealth(_req: Request, res: Response): void {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    requestId: _req.requestId,
  });
}
