import { Router } from 'express';
import { notificationsController } from './notifications.controller';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { validate } from '../../middleware/validate';
import { notificationsValidator } from './notifications.validator';

const router = Router();

/**
 * Route definitions for Notification API
 */

// Public / Authenticated read routes
router.get('/', notificationsController.getAll);
router.get('/statistics', authenticate, authorize(['ADMIN', 'SUPER_ADMIN', 'SELLER']), notificationsController.getStatistics);
router.get('/export', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), notificationsController.exportData);
router.get('/:id', notificationsController.getById);

// Protected write operations
router.post(
  '/',
  authenticate,
  validate(notificationsValidator.createSchema),
  notificationsController.create
);

router.put(
  '/:id',
  authenticate,
  validate(notificationsValidator.updateSchema),
  notificationsController.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  notificationsController.delete
);

router.post(
  '/bulk',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  validate(notificationsValidator.bulkSchema),
  notificationsController.bulkOperation
);

export default router;
