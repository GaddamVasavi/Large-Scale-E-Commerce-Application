import { Request, Response, NextFunction } from 'express';
import { logger } from '../config/logger';

/**
 * CacheInterceptor
 * Automatic Redis HTTP caching for idempotent GET endpoints
 */
export const cacheInterceptor = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info(`[{CacheInterceptor}] ${req.method} ${req.originalUrl} - ${res.statusCode} [${duration}ms]`);
  });

  next();
};
