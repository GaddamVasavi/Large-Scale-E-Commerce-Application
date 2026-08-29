import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken } from '../utils';
import { AppError } from './errorHandler';
import { prisma } from '../config';

export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies?.accessToken) {
      token = req.cookies.accessToken;
    }

    if (!token) {
      return next(new AppError(401, 'Not authenticated', 'UNAUTHORIZED'));
    }

    const decoded = verifyAccessToken(token);

    // Using any for Prisma as schema doesn't exist yet
    const user = await (prisma as any).user.findUnique({
      where: { id: decoded.id },
      select: { id: true, email: true, role: true, isActive: true }
    });

    if (!user) {
      return next(new AppError(401, 'User no longer exists', 'USER_NOT_FOUND'));
    }

    if (!user.isActive) {
      return next(new AppError(401, 'User account is deactivated', 'USER_DEACTIVATED'));
    }

    req.user = user;
    next();
  } catch (error) {
    next(new AppError(401, 'Invalid token or session expired', 'INVALID_TOKEN'));
  }
};

export const optionalAuth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies?.accessToken) {
      token = req.cookies.accessToken;
    }

    if (!token) {
      return next();
    }

    const decoded = verifyAccessToken(token);
    const user = await (prisma as any).user.findUnique({
      where: { id: decoded.id },
      select: { id: true, email: true, role: true, isActive: true }
    });

    if (user && user.isActive) {
      req.user = user;
    }
    
    next();
  } catch (error) {
    next();
  }
};
