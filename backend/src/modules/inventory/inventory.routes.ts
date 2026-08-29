import { Router } from 'express';
import { inventoryController } from './inventory.controller';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { validate } from '../../middleware/validate';
import { inventoryValidator } from './inventory.validator';

const router = Router();

/**
 * Route definitions for Inventory API
 */

// Public / Authenticated read routes
router.get('/', inventoryController.getAll);
router.get('/statistics', authenticate, authorize(['ADMIN', 'SUPER_ADMIN', 'SELLER']), inventoryController.getStatistics);
router.get('/export', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), inventoryController.exportData);
router.get('/:id', inventoryController.getById);

// Protected write operations
router.post(
  '/',
  authenticate,
  validate(inventoryValidator.createSchema),
  inventoryController.create
);

router.put(
  '/:id',
  authenticate,
  validate(inventoryValidator.updateSchema),
  inventoryController.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  inventoryController.delete
);

router.post(
  '/bulk',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  validate(inventoryValidator.bulkSchema),
  inventoryController.bulkOperation
);

export default router;
