import { Router } from 'express';
import { ordersController } from './orders.controller';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { validate } from '../../middleware/validate';
import { ordersValidator } from './orders.validator';

const router = Router();

/**
 * Route definitions for Order API
 */

// Public / Authenticated read routes
router.get('/', ordersController.getAll);
router.get('/statistics', authenticate, authorize(['ADMIN', 'SUPER_ADMIN', 'SELLER']), ordersController.getStatistics);
router.get('/export', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), ordersController.exportData);
router.get('/:id', ordersController.getById);

// Protected write operations
router.post(
  '/',
  authenticate,
  validate(ordersValidator.createSchema),
  ordersController.create
);

router.put(
  '/:id',
  authenticate,
  validate(ordersValidator.updateSchema),
  ordersController.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  ordersController.delete
);

router.post(
  '/bulk',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  validate(ordersValidator.bulkSchema),
  ordersController.bulkOperation
);

export default router;
