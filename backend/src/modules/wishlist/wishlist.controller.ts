import { Request, Response, NextFunction } from 'express';
import { wishlistService } from './wishlist.service';
import { sendSuccess, sendCreated, sendNotFound, sendBadRequest, sendPaginated } from '../../utils/response';
import { logger } from '../../config/logger';

/**
 * Controller for Wishlist domain
 * Customer wishlist collections, price drop notifications, back-in-stock alerts, and wishlist-to-cart migration
 */
export class WishlistController {
  private service: typeof wishlistService;

  constructor() {
    this.service = wishlistService;
  }

  /**
   * Retrieve list of wishlist with pagination, filtering, and sorting
   */
  public getAll = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const page = parseInt(req.query.page as string, 10) || 1;
      const limit = parseInt(req.query.limit as string, 10) || 20;
      const sortBy = (req.query.sortBy as string) || 'createdAt';
      const sortOrder = ((req.query.sortOrder as string) || 'desc') as 'asc' | 'desc';
      const filters = { ...req.query };
      delete filters.page;
      delete filters.limit;
      delete filters.sortBy;
      delete filters.sortOrder;

      const result = await this.service.findAll({ page, limit, sortBy, sortOrder, filters });
      sendPaginated(res, result.items, result.pagination, 'Wishlist list retrieved successfully');
    } catch (error) {
      logger.error(`Error in WishlistController.getAll:`, error);
      next(error);
    }
  };

  /**
   * Retrieve single Wishlist by ID
   */
  public getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const item = await this.service.findById(id);
      if (!item) {
        sendNotFound(res, `Wishlist with ID ${id} not found`);
        return;
      }
      sendSuccess(res, item, `Wishlist details retrieved successfully`);
    } catch (error) {
      logger.error(`Error in WishlistController.getById:`, error);
      next(error);
    }
  };

  /**
   * Create new Wishlist
   */
  public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = (req as any).user?.id || 'system';
      const createdItem = await this.service.create(req.body, userId);
      sendCreated(res, createdItem, `Wishlist created successfully`);
    } catch (error) {
      logger.error(`Error in WishlistController.create:`, error);
      next(error);
    }
  };

  /**
   * Update existing Wishlist by ID
   */
  public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const updatedItem = await this.service.update(id, req.body, userId);
      if (!updatedItem) {
        sendNotFound(res, `Wishlist with ID ${id} not found`);
        return;
      }
      sendSuccess(res, updatedItem, `Wishlist updated successfully`);
    } catch (error) {
      logger.error(`Error in WishlistController.update:`, error);
      next(error);
    }
  };

  /**
   * Delete existing Wishlist by ID
   */
  public delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const deleted = await this.service.delete(id, userId);
      if (!deleted) {
        sendNotFound(res, `Wishlist with ID ${id} not found`);
        return;
      }
      sendSuccess(res, { id, deleted: true }, `Wishlist deleted successfully`);
    } catch (error) {
      logger.error(`Error in WishlistController.delete:`, error);
      next(error);
    }
  };

  /**
   * Execute bulk operations on wishlist
   */
  public bulkOperation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { action, ids, payload } = req.body;
      const userId = (req as any).user?.id || 'system';
      const result = await this.service.processBulk(action, ids, payload, userId);
      sendSuccess(res, result, `Bulk ${action} on wishlist executed successfully`);
    } catch (error) {
      logger.error(`Error in WishlistController.bulkOperation:`, error);
      next(error);
    }
  };

  /**
   * Export wishlist dataset
   */
  public exportData = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const format = (req.query.format as string) || 'json';
      const data = await this.service.exportDataset(format, req.query);
      if (format === 'csv') {
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="wishlist_export.csv"`);
        res.status(200).send(data);
        return;
      }
      sendSuccess(res, data, `Wishlist data exported successfully`);
    } catch (error) {
      logger.error(`Error in WishlistController.exportData:`, error);
      next(error);
    }
  };

  /**
   * Retrieve aggregate statistics for wishlist
   */
  public getStatistics = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const timeframe = (req.query.timeframe as string) || '30d';
      const stats = await this.service.computeStats(timeframe);
      sendSuccess(res, stats, `Wishlist statistics computed successfully`);
    } catch (error) {
      logger.error(`Error in WishlistController.getStatistics:`, error);
      next(error);
    }
  };
}

export const wishlistController = new WishlistController();
