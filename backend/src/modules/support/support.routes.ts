import { Router } from 'express';
import { supportController } from './support.controller';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { validate } from '../../middleware/validate';
import { supportValidator } from './support.validator';

const router = Router();

/**
 * Route definitions for SupportTicket API
 */

// Public / Authenticated read routes
router.get('/', supportController.getAll);
router.get('/statistics', authenticate, authorize(['ADMIN', 'SUPER_ADMIN', 'SELLER']), supportController.getStatistics);
router.get('/export', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), supportController.exportData);
router.get('/:id', supportController.getById);

// Protected write operations
router.post(
  '/',
  authenticate,
  validate(supportValidator.createSchema),
  supportController.create
);

router.put(
  '/:id',
  authenticate,
  validate(supportValidator.updateSchema),
  supportController.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  supportController.delete
);

router.post(
  '/bulk',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  validate(supportValidator.bulkSchema),
  supportController.bulkOperation
);

export default router;
