import { Request, Response, NextFunction } from 'express';
import { logger } from '../config';
import { sendError } from '../utils';

export class AppError extends Error {
  statusCode: number;
  errorCode: string;
  isOperational: boolean;

  constructor(statusCode: number, message: string, errorCode: string = 'INTERNAL_ERROR', isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.isOperational = isOperational;
    Error.captureStackTrace(this, this.constructor);
  }
}

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  let error = { ...err };
  error.message = err.message;
  
  if (!(err instanceof AppError)) {
    logger.error('Unhandled Exception:', err);
  }

  // Prisma Errors
  if (err.code === 'P2002') {
    error = new AppError(409, 'Duplicate field value entered', 'DUPLICATE_ERROR');
  }
  if (err.code === 'P2025') {
    error = new AppError(404, 'Resource not found', 'NOT_FOUND');
  }

  // JWT Errors
  if (err.name === 'TokenExpiredError') {
    error = new AppError(401, 'Token expired, please login again', 'TOKEN_EXPIRED');
  }
  if (err.name === 'JsonWebTokenError') {
    error = new AppError(401, 'Invalid token, please login again', 'INVALID_TOKEN');
  }

  // Joi validation errors
  if (err.isJoi) {
    error = new AppError(400, err.details.map((d: any) => d.message).join(', '), 'VALIDATION_ERROR');
  }

  // Multer errors
  if (err.name === 'MulterError' && err.code === 'LIMIT_FILE_SIZE') {
    error = new AppError(400, 'File is too large', 'FILE_TOO_LARGE');
  }

  const statusCode = error.statusCode || 500;
  const message = error.message || 'Internal Server Error';
  const errorCode = error.errorCode || 'INTERNAL_ERROR';

  const isProduction = process.env.NODE_ENV === 'production';

  res.status(statusCode).json({
    success: false,
    message,
    error: {
      code: errorCode,
      ...(isProduction ? {} : { stack: err.stack }),
    }
  });
};

export const notFoundHandler = (req: Request, res: Response, next: NextFunction) => {
  const err = new AppError(404, `Cannot find ${req.originalUrl} on this server`, 'NOT_FOUND');
  next(err);
};
