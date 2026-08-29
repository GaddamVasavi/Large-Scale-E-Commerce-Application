import { Router } from 'express';
import { categoriesController } from './categories.controller';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { validate } from '../../middleware/validate';
import { categoriesValidator } from './categories.validator';

const router = Router();

/**
 * Route definitions for Category API
 */

// Public / Authenticated read routes
router.get('/', categoriesController.getAll);
router.get('/statistics', authenticate, authorize(['ADMIN', 'SUPER_ADMIN', 'SELLER']), categoriesController.getStatistics);
router.get('/export', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), categoriesController.exportData);
router.get('/:id', categoriesController.getById);

// Protected write operations
router.post(
  '/',
  authenticate,
  validate(categoriesValidator.createSchema),
  categoriesController.create
);

router.put(
  '/:id',
  authenticate,
  validate(categoriesValidator.updateSchema),
  categoriesController.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  categoriesController.delete
);

router.post(
  '/bulk',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  validate(categoriesValidator.bulkSchema),
  categoriesController.bulkOperation
);

export default router;
