import { Router } from 'express';
import { searchController } from './search.controller';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { validate } from '../../middleware/validate';
import { searchValidator } from './search.validator';

const router = Router();

/**
 * Route definitions for Search API
 */

// Public / Authenticated read routes
router.get('/', searchController.getAll);
router.get('/statistics', authenticate, authorize(['ADMIN', 'SUPER_ADMIN', 'SELLER']), searchController.getStatistics);
router.get('/export', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), searchController.exportData);
router.get('/:id', searchController.getById);

// Protected write operations
router.post(
  '/',
  authenticate,
  validate(searchValidator.createSchema),
  searchController.create
);

router.put(
  '/:id',
  authenticate,
  validate(searchValidator.updateSchema),
  searchController.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  searchController.delete
);

router.post(
  '/bulk',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  validate(searchValidator.bulkSchema),
  searchController.bulkOperation
);

export default router;
