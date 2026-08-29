import { Router } from 'express';
import { reviewsController } from './reviews.controller';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { validate } from '../../middleware/validate';
import { reviewsValidator } from './reviews.validator';

const router = Router();

/**
 * Route definitions for Review API
 */

// Public / Authenticated read routes
router.get('/', reviewsController.getAll);
router.get('/statistics', authenticate, authorize(['ADMIN', 'SUPER_ADMIN', 'SELLER']), reviewsController.getStatistics);
router.get('/export', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), reviewsController.exportData);
router.get('/:id', reviewsController.getById);

// Protected write operations
router.post(
  '/',
  authenticate,
  validate(reviewsValidator.createSchema),
  reviewsController.create
);

router.put(
  '/:id',
  authenticate,
  validate(reviewsValidator.updateSchema),
  reviewsController.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  reviewsController.delete
);

router.post(
  '/bulk',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  validate(reviewsValidator.bulkSchema),
  reviewsController.bulkOperation
);

export default router;
