import { Router } from 'express';
import { loyaltyController } from './loyalty.controller';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { validate } from '../../middleware/validate';
import { loyaltyValidator } from './loyalty.validator';

const router = Router();

/**
 * Route definitions for LoyaltyPoint API
 */

// Public / Authenticated read routes
router.get('/', loyaltyController.getAll);
router.get('/statistics', authenticate, authorize(['ADMIN', 'SUPER_ADMIN', 'SELLER']), loyaltyController.getStatistics);
router.get('/export', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), loyaltyController.exportData);
router.get('/:id', loyaltyController.getById);

// Protected write operations
router.post(
  '/',
  authenticate,
  validate(loyaltyValidator.createSchema),
  loyaltyController.create
);

router.put(
  '/:id',
  authenticate,
  validate(loyaltyValidator.updateSchema),
  loyaltyController.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  loyaltyController.delete
);

router.post(
  '/bulk',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  validate(loyaltyValidator.bulkSchema),
  loyaltyController.bulkOperation
);

export default router;
