import { Request, Response, NextFunction } from 'express';
import { promotionsService } from './promotions.service';
import { sendSuccess, sendCreated, sendNotFound, sendBadRequest, sendPaginated } from '../../utils/response';
import { logger } from '../../config/logger';

/**
 * Controller for Promotion domain
 * Promotion rules engine, tiered cart discounts, coupon code validators, BOGO logic, flash sale timers, and gift card balances
 */
export class PromotionController {
  private service: typeof promotionsService;

  constructor() {
    this.service = promotionsService;
  }

  /**
   * Retrieve list of promotions with pagination, filtering, and sorting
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
      sendPaginated(res, result.items, result.pagination, 'Promotion list retrieved successfully');
    } catch (error) {
      logger.error(`Error in PromotionController.getAll:`, error);
      next(error);
    }
  };

  /**
   * Retrieve single Promotion by ID
   */
  public getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const item = await this.service.findById(id);
      if (!item) {
        sendNotFound(res, `Promotion with ID ${id} not found`);
        return;
      }
      sendSuccess(res, item, `Promotion details retrieved successfully`);
    } catch (error) {
      logger.error(`Error in PromotionController.getById:`, error);
      next(error);
    }
  };

  /**
   * Create new Promotion
   */
  public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = (req as any).user?.id || 'system';
      const createdItem = await this.service.create(req.body, userId);
      sendCreated(res, createdItem, `Promotion created successfully`);
    } catch (error) {
      logger.error(`Error in PromotionController.create:`, error);
      next(error);
    }
  };

  /**
   * Update existing Promotion by ID
   */
  public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const updatedItem = await this.service.update(id, req.body, userId);
      if (!updatedItem) {
        sendNotFound(res, `Promotion with ID ${id} not found`);
        return;
      }
      sendSuccess(res, updatedItem, `Promotion updated successfully`);
    } catch (error) {
      logger.error(`Error in PromotionController.update:`, error);
      next(error);
    }
  };

  /**
   * Delete existing Promotion by ID
   */
  public delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const deleted = await this.service.delete(id, userId);
      if (!deleted) {
        sendNotFound(res, `Promotion with ID ${id} not found`);
        return;
      }
      sendSuccess(res, { id, deleted: true }, `Promotion deleted successfully`);
    } catch (error) {
      logger.error(`Error in PromotionController.delete:`, error);
      next(error);
    }
  };

  /**
   * Execute bulk operations on promotions
   */
  public bulkOperation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { action, ids, payload } = req.body;
      const userId = (req as any).user?.id || 'system';
      const result = await this.service.processBulk(action, ids, payload, userId);
      sendSuccess(res, result, `Bulk ${action} on promotions executed successfully`);
    } catch (error) {
      logger.error(`Error in PromotionController.bulkOperation:`, error);
      next(error);
    }
  };

  /**
   * Export promotions dataset
   */
  public exportData = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const format = (req.query.format as string) || 'json';
      const data = await this.service.exportDataset(format, req.query);
      if (format === 'csv') {
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="promotions_export.csv"`);
        res.status(200).send(data);
        return;
      }
      sendSuccess(res, data, `Promotion data exported successfully`);
    } catch (error) {
      logger.error(`Error in PromotionController.exportData:`, error);
      next(error);
    }
  };

  /**
   * Retrieve aggregate statistics for promotions
   */
  public getStatistics = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const timeframe = (req.query.timeframe as string) || '30d';
      const stats = await this.service.computeStats(timeframe);
      sendSuccess(res, stats, `Promotion statistics computed successfully`);
    } catch (error) {
      logger.error(`Error in PromotionController.getStatistics:`, error);
      next(error);
    }
  };
}

export const promotionsController = new PromotionController();
