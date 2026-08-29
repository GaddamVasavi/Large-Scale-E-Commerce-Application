import { Request, Response, NextFunction } from 'express';
import { logger } from '../config/logger';

/**
 * TransformInterceptor
 * Standardizes all outgoing responses into uniform { success, data, meta } structure
 */
export const transformInterceptor = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info(`[{TransformInterceptor}] ${req.method} ${req.originalUrl} - ${res.statusCode} [${duration}ms]`);
  });

  next();
};
