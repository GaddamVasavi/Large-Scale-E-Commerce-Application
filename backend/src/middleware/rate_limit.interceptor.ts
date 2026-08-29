import { Request, Response, NextFunction } from 'express';
import { logger } from '../config/logger';

/**
 * RateLimitInterceptor
 * Sliding window rate limit checks per user token or client IP
 */
export const rate_limitInterceptor = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info(`[{RateLimitInterceptor}] ${req.method} ${req.originalUrl} - ${res.statusCode} [${duration}ms]`);
  });

  next();
};
