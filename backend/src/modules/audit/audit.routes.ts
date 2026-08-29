import { Router } from 'express';
import { auditController } from './audit.controller';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { validate } from '../../middleware/validate';
import { auditValidator } from './audit.validator';

const router = Router();

/**
 * Route definitions for Audit API
 */

// Public / Authenticated read routes
router.get('/', auditController.getAll);
router.get('/statistics', authenticate, authorize(['ADMIN', 'SUPER_ADMIN', 'SELLER']), auditController.getStatistics);
router.get('/export', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), auditController.exportData);
router.get('/:id', auditController.getById);

// Protected write operations
router.post(
  '/',
  authenticate,
  validate(auditValidator.createSchema),
  auditController.create
);

router.put(
  '/:id',
  authenticate,
  validate(auditValidator.updateSchema),
  auditController.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  auditController.delete
);

router.post(
  '/bulk',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  validate(auditValidator.bulkSchema),
  auditController.bulkOperation
);

export default router;
