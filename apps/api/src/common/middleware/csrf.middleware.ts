import type { NextFunction, Request, Response } from 'express';

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);
const CSRF_HEADER = 'x-requested-with';
const CSRF_HEADER_VALUE = 'XMLHttpRequest';

/**
 * Cookie-based sessions are sent automatically, so every state-changing request
 * must also carry the custom header from TDR-017. This runs before any handler.
 */
export function requireCsrfHeader(req: Request, res: Response, next: NextFunction): void {
  if (SAFE_METHODS.has(req.method.toUpperCase()) || req.get(CSRF_HEADER) === CSRF_HEADER_VALUE) {
    next();
    return;
  }

  res.status(403).json({
    error: { code: 'CSRF_ERROR', message: 'طلب غير مسموح' },
  });
}
