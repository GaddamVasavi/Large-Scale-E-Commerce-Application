import { Request, Response, NextFunction } from 'express';
import { cartService } from './cart.service';
import { sendSuccess, sendCreated, sendNotFound, sendBadRequest, sendPaginated } from '../../utils/response';
import { logger } from '../../config/logger';

/**
 * Controller for Cart domain
 * Persistent shopping carts, session-to-user merging, coupon validation, dynamic tax and shipping calculations, and inventory reservation lock
 */
export class CartController {
  private service: typeof cartService;

  constructor() {
    this.service = cartService;
  }

  /**
   * Retrieve list of cart with pagination, filtering, and sorting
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
      sendPaginated(res, result.items, result.pagination, 'Cart list retrieved successfully');
    } catch (error) {
      logger.error(`Error in CartController.getAll:`, error);
      next(error);
    }
  };

  /**
   * Retrieve single Cart by ID
   */
  public getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const item = await this.service.findById(id);
      if (!item) {
        sendNotFound(res, `Cart with ID ${id} not found`);
        return;
      }
      sendSuccess(res, item, `Cart details retrieved successfully`);
    } catch (error) {
      logger.error(`Error in CartController.getById:`, error);
      next(error);
    }
  };

  /**
   * Create new Cart
   */
  public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = (req as any).user?.id || 'system';
      const createdItem = await this.service.create(req.body, userId);
      sendCreated(res, createdItem, `Cart created successfully`);
    } catch (error) {
      logger.error(`Error in CartController.create:`, error);
      next(error);
    }
  };

  /**
   * Update existing Cart by ID
   */
  public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const updatedItem = await this.service.update(id, req.body, userId);
      if (!updatedItem) {
        sendNotFound(res, `Cart with ID ${id} not found`);
        return;
      }
      sendSuccess(res, updatedItem, `Cart updated successfully`);
    } catch (error) {
      logger.error(`Error in CartController.update:`, error);
      next(error);
    }
  };

  /**
   * Delete existing Cart by ID
   */
  public delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const deleted = await this.service.delete(id, userId);
      if (!deleted) {
        sendNotFound(res, `Cart with ID ${id} not found`);
        return;
      }
      sendSuccess(res, { id, deleted: true }, `Cart deleted successfully`);
    } catch (error) {
      logger.error(`Error in CartController.delete:`, error);
      next(error);
    }
  };

  /**
   * Execute bulk operations on cart
   */
  public bulkOperation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { action, ids, payload } = req.body;
      const userId = (req as any).user?.id || 'system';
      const result = await this.service.processBulk(action, ids, payload, userId);
      sendSuccess(res, result, `Bulk ${action} on cart executed successfully`);
    } catch (error) {
      logger.error(`Error in CartController.bulkOperation:`, error);
      next(error);
    }
  };

  /**
   * Export cart dataset
   */
  public exportData = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const format = (req.query.format as string) || 'json';
      const data = await this.service.exportDataset(format, req.query);
      if (format === 'csv') {
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="cart_export.csv"`);
        res.status(200).send(data);
        return;
      }
      sendSuccess(res, data, `Cart data exported successfully`);
    } catch (error) {
      logger.error(`Error in CartController.exportData:`, error);
      next(error);
    }
  };

  /**
   * Retrieve aggregate statistics for cart
   */
  public getStatistics = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const timeframe = (req.query.timeframe as string) || '30d';
      const stats = await this.service.computeStats(timeframe);
      sendSuccess(res, stats, `Cart statistics computed successfully`);
    } catch (error) {
      logger.error(`Error in CartController.getStatistics:`, error);
      next(error);
    }
  };
}

export const cartController = new CartController();
