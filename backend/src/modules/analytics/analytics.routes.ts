import { Router } from 'express';
import { analyticsController } from './analytics.controller';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { validate } from '../../middleware/validate';
import { analyticsValidator } from './analytics.validator';

const router = Router();

/**
 * Route definitions for Analytics API
 */

// Public / Authenticated read routes
router.get('/', analyticsController.getAll);
router.get('/statistics', authenticate, authorize(['ADMIN', 'SUPER_ADMIN', 'SELLER']), analyticsController.getStatistics);
router.get('/export', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), analyticsController.exportData);
router.get('/:id', analyticsController.getById);

// Protected write operations
router.post(
  '/',
  authenticate,
  validate(analyticsValidator.createSchema),
  analyticsController.create
);

router.put(
  '/:id',
  authenticate,
  validate(analyticsValidator.updateSchema),
  analyticsController.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  analyticsController.delete
);

router.post(
  '/bulk',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  validate(analyticsValidator.bulkSchema),
  analyticsController.bulkOperation
);

export default router;
