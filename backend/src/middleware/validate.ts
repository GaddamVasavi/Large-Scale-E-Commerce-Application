import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import { AppError } from './errorHandler';

export const validate = (schema: Joi.ObjectSchema, property: 'body' | 'query' | 'params' = 'body') => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error, value } = schema.validate(req[property], {
      abortEarly: false,
      stripUnknown: true, // Remove unknown keys
    });
    
    if (error) {
      const details = error.details.map(i => i.message).join(', ');
      return next(new AppError(400, details, 'VALIDATION_ERROR'));
    }

    // Replace request data with validated data (e.g. types casted)
    req[property] = value;
    next();
  };
};
