/**
 * Extend Express Request for typed locals (e.g. requestId).
 */
export {};

declare global {
  namespace Express {
    interface Request {
      requestId?: string;
      startTime?: number;
    }
  }
}
