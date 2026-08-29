import { Router } from 'express';
import { promotionsController } from './promotions.controller';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { validate } from '../../middleware/validate';
import { promotionsValidator } from './promotions.validator';

const router = Router();

/**
 * Route definitions for Promotion API
 */

// Public / Authenticated read routes
router.get('/', promotionsController.getAll);
router.get('/statistics', authenticate, authorize(['ADMIN', 'SUPER_ADMIN', 'SELLER']), promotionsController.getStatistics);
router.get('/export', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), promotionsController.exportData);
router.get('/:id', promotionsController.getById);

// Protected write operations
router.post(
  '/',
  authenticate,
  validate(promotionsValidator.createSchema),
  promotionsController.create
);

router.put(
  '/:id',
  authenticate,
  validate(promotionsValidator.updateSchema),
  promotionsController.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  promotionsController.delete
);

router.post(
  '/bulk',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  validate(promotionsValidator.bulkSchema),
  promotionsController.bulkOperation
);

export default router;
