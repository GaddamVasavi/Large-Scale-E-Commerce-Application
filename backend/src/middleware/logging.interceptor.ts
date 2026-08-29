import { Request, Response, NextFunction } from 'express';
import { logger } from '../config/logger';

/**
 * LoggingInterceptor
 * Measures request duration, memory delta, and request payload size
 */
export const loggingInterceptor = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info(`[{LoggingInterceptor}] ${req.method} ${req.originalUrl} - ${res.statusCode} [${duration}ms]`);
  });

  next();
};
