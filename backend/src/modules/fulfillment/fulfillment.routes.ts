import { Router } from 'express';
import { fulfillmentController } from './fulfillment.controller';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { validate } from '../../middleware/validate';
import { fulfillmentValidator } from './fulfillment.validator';

const router = Router();

/**
 * Route definitions for Fulfillment API
 */

// Public / Authenticated read routes
router.get('/', fulfillmentController.getAll);
router.get('/statistics', authenticate, authorize(['ADMIN', 'SUPER_ADMIN', 'SELLER']), fulfillmentController.getStatistics);
router.get('/export', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), fulfillmentController.exportData);
router.get('/:id', fulfillmentController.getById);

// Protected write operations
router.post(
  '/',
  authenticate,
  validate(fulfillmentValidator.createSchema),
  fulfillmentController.create
);

router.put(
  '/:id',
  authenticate,
  validate(fulfillmentValidator.updateSchema),
  fulfillmentController.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  fulfillmentController.delete
);

router.post(
  '/bulk',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  validate(fulfillmentValidator.bulkSchema),
  fulfillmentController.bulkOperation
);

export default router;
