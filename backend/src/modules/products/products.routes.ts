import { Router } from 'express';
import { productsController } from './products.controller';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { validate } from '../../middleware/validate';
import { productsValidator } from './products.validator';

const router = Router();

/**
 * Route definitions for Product API
 */

// Public / Authenticated read routes
router.get('/', productsController.getAll);
router.get('/statistics', authenticate, authorize(['ADMIN', 'SUPER_ADMIN', 'SELLER']), productsController.getStatistics);
router.get('/export', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), productsController.exportData);
router.get('/:id', productsController.getById);

// Protected write operations
router.post(
  '/',
  authenticate,
  validate(productsValidator.createSchema),
  productsController.create
);

router.put(
  '/:id',
  authenticate,
  validate(productsValidator.updateSchema),
  productsController.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  productsController.delete
);

router.post(
  '/bulk',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  validate(productsValidator.bulkSchema),
  productsController.bulkOperation
);

export default router;
