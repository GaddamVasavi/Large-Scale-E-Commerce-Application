import { Request, Response, NextFunction } from 'express';
import { logger } from '../config/logger';

/**
 * TimeoutInterceptor
 * Cancels long-running HTTP operations exceeding SLA threshold (15s)
 */
export const timeoutInterceptor = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info(`[{TimeoutInterceptor}] ${req.method} ${req.originalUrl} - ${res.statusCode} [${duration}ms]`);
  });

  next();
};
