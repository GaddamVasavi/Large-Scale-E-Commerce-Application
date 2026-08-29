import rateLimit from 'express-rate-limit';
import { env } from '../config';

const createLimiter = (windowMs: number, max: number, message: string) => {
  return rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      message,
      error: { code: 'RATE_LIMIT_EXCEEDED' }
    }
  });
};

export const apiLimiter = createLimiter(
  env.RATE_LIMIT_WINDOW_MS,
  env.RATE_LIMIT_MAX_REQUESTS,
  'Too many requests from this IP, please try again later'
);

export const authLimiter = createLimiter(
  15 * 60 * 1000, // 15 mins
  20,
  'Too many authentication attempts, please try again later'
);

export const uploadLimiter = createLimiter(
  15 * 60 * 1000,
  10,
  'Too many upload requests, please try again later'
);
