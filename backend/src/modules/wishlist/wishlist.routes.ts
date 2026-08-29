import { Router } from 'express';
import { wishlistController } from './wishlist.controller';
import { authenticate } from '../../middleware/auth';
import { authorize } from '../../middleware/authorize';
import { validate } from '../../middleware/validate';
import { wishlistValidator } from './wishlist.validator';

const router = Router();

/**
 * Route definitions for Wishlist API
 */

// Public / Authenticated read routes
router.get('/', wishlistController.getAll);
router.get('/statistics', authenticate, authorize(['ADMIN', 'SUPER_ADMIN', 'SELLER']), wishlistController.getStatistics);
router.get('/export', authenticate, authorize(['ADMIN', 'SUPER_ADMIN']), wishlistController.exportData);
router.get('/:id', wishlistController.getById);

// Protected write operations
router.post(
  '/',
  authenticate,
  validate(wishlistValidator.createSchema),
  wishlistController.create
);

router.put(
  '/:id',
  authenticate,
  validate(wishlistValidator.updateSchema),
  wishlistController.update
);

router.delete(
  '/:id',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  wishlistController.delete
);

router.post(
  '/bulk',
  authenticate,
  authorize(['ADMIN', 'SUPER_ADMIN']),
  validate(wishlistValidator.bulkSchema),
  wishlistController.bulkOperation
);

export default router;
