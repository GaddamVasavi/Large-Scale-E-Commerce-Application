import { Router } from 'express';
import { vendorsController } from './vendors.controller';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { validate } from '../../middleware/validate';
import { vendorsValidator } from './vendors.validator';

const router = Router();

/**
 * Route definitions for Vendor API
 */

// Public / Authenticated read routes
router.get('/', vendorsController.getAll);
router.get('/statistics', authenticate, authorize(['ADMIN', 'SUPER_ADMIN', 'SELLER']), vendorsController.getStatistics);
router.get('/export', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), vendorsController.exportData);
router.get('/:id', vendorsController.getById);

// Protected write operations
router.post(
  '/',
  authenticate,
  validate(vendorsValidator.createSchema),
  vendorsController.create
);

router.put(
  '/:id',
  authenticate,
  validate(vendorsValidator.updateSchema),
  vendorsController.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  vendorsController.delete
);

router.post(
  '/bulk',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  validate(vendorsValidator.bulkSchema),
  vendorsController.bulkOperation
);

export default router;
