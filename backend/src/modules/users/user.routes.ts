import { Router } from 'express';
import { UserController } from './user.controller';
import { validate } from '../../middleware/validate';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { uploadSingle } from '../../middleware/upload';
import {
  updateProfileSchema,
  createAddressSchema,
  updateAddressSchema,
  updateUserStatusSchema,
  updateUserRoleSchema,
  userIdParamSchema,
  addressIdParamSchema,
  listUsersQuerySchema,
} from './user.validator';
import { UserRole } from '@prisma/client';

const router = Router();

// Profile Routes
router.get('/profile', authenticate, UserController.getProfile);
router.put('/profile', authenticate, validate(updateProfileSchema), UserController.updateProfile);
router.put('/avatar', authenticate, uploadSingle('avatar'), UserController.updateAvatar);
router.delete('/avatar', authenticate, UserController.removeAvatar);

// Address Routes
router.get('/addresses', authenticate, UserController.getAddresses);
router.post('/addresses', authenticate, validate(createAddressSchema), UserController.addAddress);
router.put(
  '/addresses/:addressId',
  authenticate,
  validate(addressIdParamSchema, 'params'),
  validate(updateAddressSchema, 'body'),
  UserController.updateAddress
);
router.delete('/addresses/:addressId', authenticate, validate(addressIdParamSchema, 'params'), UserController.deleteAddress);
router.put('/addresses/:addressId/default', authenticate, validate(addressIdParamSchema, 'params'), UserController.setDefaultAddress);

// Login History
router.get('/login-history', authenticate, UserController.getLoginHistory);

// Admin Routes
router.get('/', authenticate, authorize(UserRole.ADMIN), validate(listUsersQuerySchema, 'query'), UserController.getAllUsers);
router.get('/:id', authenticate, authorize(UserRole.ADMIN), validate(userIdParamSchema, 'params'), UserController.getUserById);
router.put('/:id/status', authenticate, authorize(UserRole.ADMIN), validate(userIdParamSchema, 'params'), validate(updateUserStatusSchema), UserController.updateUserStatus);
router.put('/:id/role', authenticate, authorize(UserRole.ADMIN), validate(userIdParamSchema, 'params'), validate(updateUserRoleSchema), UserController.updateUserRole);
router.delete('/:id', authenticate, authorize(UserRole.ADMIN), validate(userIdParamSchema, 'params'), UserController.deleteUser);

export { router as userRoutes };
