import { Router } from 'express';
import { cartController } from './cart.controller';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { validate } from '../../middleware/validate';
import { cartValidator } from './cart.validator';

const router = Router();

/**
 * Route definitions for Cart API
 */

// Public / Authenticated read routes
router.get('/', cartController.getAll);
router.get('/statistics', authenticate, authorize(['ADMIN', 'SUPER_ADMIN', 'SELLER']), cartController.getStatistics);
router.get('/export', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), cartController.exportData);
router.get('/:id', cartController.getById);

// Protected write operations
router.post(
  '/',
  authenticate,
  validate(cartValidator.createSchema),
  cartController.create
);

router.put(
  '/:id',
  authenticate,
  validate(cartValidator.updateSchema),
  cartController.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  cartController.delete
);

router.post(
  '/bulk',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  validate(cartValidator.bulkSchema),
  cartController.bulkOperation
);

export default router;
