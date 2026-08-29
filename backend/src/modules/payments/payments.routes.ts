import { Router } from 'express';
import { paymentsController } from './payments.controller';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { validate } from '../../middleware/validate';
import { paymentsValidator } from './payments.validator';

const router = Router();

/**
 * Route definitions for Payment API
 */

// Public / Authenticated read routes
router.get('/', paymentsController.getAll);
router.get('/statistics', authenticate, authorize(['ADMIN', 'SUPER_ADMIN', 'SELLER']), paymentsController.getStatistics);
router.get('/export', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), paymentsController.exportData);
router.get('/:id', paymentsController.getById);

// Protected write operations
router.post(
  '/',
  authenticate,
  validate(paymentsValidator.createSchema),
  paymentsController.create
);

router.put(
  '/:id',
  authenticate,
  validate(paymentsValidator.updateSchema),
  paymentsController.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  paymentsController.delete
);

router.post(
  '/bulk',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  validate(paymentsValidator.bulkSchema),
  paymentsController.bulkOperation
);

export default router;
