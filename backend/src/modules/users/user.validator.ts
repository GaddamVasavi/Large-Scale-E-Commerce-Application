import Joi from 'joi';
import { UserRole } from '@prisma/client';

export const updateProfileSchema = Joi.object({
  firstName: Joi.string().min(2).max(50).optional(),
  lastName: Joi.string().min(2).max(50).optional(),
  phone: Joi.string().pattern(/^\+?[1-9]\d{1,14}$/).optional(),
});

export const createAddressSchema = Joi.object({
  street: Joi.string().required(),
  city: Joi.string().required(),
  state: Joi.string().required(),
  zipCode: Joi.string().required(),
  country: Joi.string().default('India').required(),
  phone: Joi.string().pattern(/^\+?[1-9]\d{1,14}$/).required(),
  isDefault: Joi.boolean().optional(),
  label: Joi.string().valid('home', 'work', 'other').optional(),
});

export const updateAddressSchema = Joi.object({
  street: Joi.string().optional(),
  city: Joi.string().optional(),
  state: Joi.string().optional(),
  zipCode: Joi.string().optional(),
  country: Joi.string().optional(),
  phone: Joi.string().pattern(/^\+?[1-9]\d{1,14}$/).optional(),
  isDefault: Joi.boolean().optional(),
  label: Joi.string().valid('home', 'work', 'other').optional(),
});

export const updateUserStatusSchema = Joi.object({
  isActive: Joi.boolean().required(),
});

export const updateUserRoleSchema = Joi.object({
  role: Joi.string().valid(UserRole.CUSTOMER, UserRole.ADMIN).required(),
});

export const userIdParamSchema = Joi.object({
  id: Joi.string().uuid().required(),
});

export const addressIdParamSchema = Joi.object({
  addressId: Joi.string().uuid().required(),
});

export const listUsersQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).optional().default(1),
  limit: Joi.number().integer().min(1).max(100).optional().default(10),
  search: Joi.string().optional(),
  role: Joi.string().valid(UserRole.CUSTOMER, UserRole.ADMIN).optional(),
  isActive: Joi.boolean().optional(),
});
