import { Router } from 'express';
import { returnsController } from './returns.controller';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { validate } from '../../middleware/validate';
import { returnsValidator } from './returns.validator';

const router = Router();

/**
 * Route definitions for Return API
 */

// Public / Authenticated read routes
router.get('/', returnsController.getAll);
router.get('/statistics', authenticate, authorize(['ADMIN', 'SUPER_ADMIN', 'SELLER']), returnsController.getStatistics);
router.get('/export', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), returnsController.exportData);
router.get('/:id', returnsController.getById);

// Protected write operations
router.post(
  '/',
  authenticate,
  validate(returnsValidator.createSchema),
  returnsController.create
);

router.put(
  '/:id',
  authenticate,
  validate(returnsValidator.updateSchema),
  returnsController.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  returnsController.delete
);

router.post(
  '/bulk',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  validate(returnsValidator.bulkSchema),
  returnsController.bulkOperation
);

export default router;
