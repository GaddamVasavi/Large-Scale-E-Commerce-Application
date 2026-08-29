import Joi from 'joi';

/**
 * Input validation schemas for Notification
 */
export class NotificationValidator {
  public static createSchema = Joi.object({
    name: Joi.string().min(2).max(255).optional(),
    title: Joi.string().min(2).max(255).optional(),
    code: Joi.string().alphanum().min(2).max(50).optional(),
    slug: Joi.string().min(2).max(255).optional(),
    description: Joi.string().max(2000).allow('', null).optional(),
    status: Joi.string().optional(),
    isActive: Joi.boolean().default(true),
    metadata: Joi.object().optional(),
    attributes: Joi.array().items(Joi.object()).optional(),
    amount: Joi.number().min(0).optional(),
    price: Joi.number().min(0).optional(),
    quantity: Joi.number().integer().min(0).optional(),
  }).unknown(true);

  public static updateSchema = Joi.object({
    name: Joi.string().min(2).max(255).optional(),
    title: Joi.string().min(2).max(255).optional(),
    code: Joi.string().alphanum().min(2).max(50).optional(),
    slug: Joi.string().min(2).max(255).optional(),
    description: Joi.string().max(2000).allow('', null).optional(),
    status: Joi.string().optional(),
    isActive: Joi.boolean().optional(),
    metadata: Joi.object().optional(),
    attributes: Joi.array().items(Joi.object()).optional(),
    amount: Joi.number().min(0).optional(),
    price: Joi.number().min(0).optional(),
    quantity: Joi.number().integer().min(0).optional(),
  }).unknown(true);

  public static bulkSchema = Joi.object({
    action: Joi.string().valid('delete', 'update', 'activate', 'deactivate').required(),
    ids: Joi.array().items(Joi.string().uuid()).min(1).required(),
    payload: Joi.object().optional(),
  });
}

export const notificationsValidator = NotificationValidator;
