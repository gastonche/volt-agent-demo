import type { Request, Response } from 'express';

/**
 * Example API endpoint.
 */
export async function getApiInfo(
  _req: Request,
  res: Response
): Promise<void> {
  res.json({
    message: 'Welcome to the API',
    version: '1.0.0',
    requestId: _req.requestId,
  });
}
