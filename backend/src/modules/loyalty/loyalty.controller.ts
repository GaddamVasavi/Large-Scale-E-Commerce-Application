import { Request, Response, NextFunction } from 'express';
import { loyaltyService } from './loyalty.service';
import { sendSuccess, sendCreated, sendNotFound, sendBadRequest, sendPaginated } from '../../utils/response';
import { logger } from '../../config/logger';

/**
 * Controller for LoyaltyPoint domain
 * Customer reward points ledger, tier upgrades (Bronze, Silver, Gold, Platinum), points redemption on checkout, and referral bonus awards
 */
export class LoyaltyPointController {
  private service: typeof loyaltyService;

  constructor() {
    this.service = loyaltyService;
  }

  /**
   * Retrieve list of loyalty with pagination, filtering, and sorting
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
      sendPaginated(res, result.items, result.pagination, 'LoyaltyPoint list retrieved successfully');
    } catch (error) {
      logger.error(`Error in LoyaltyPointController.getAll:`, error);
      next(error);
    }
  };

  /**
   * Retrieve single LoyaltyPoint by ID
   */
  public getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const item = await this.service.findById(id);
      if (!item) {
        sendNotFound(res, `LoyaltyPoint with ID ${id} not found`);
        return;
      }
      sendSuccess(res, item, `LoyaltyPoint details retrieved successfully`);
    } catch (error) {
      logger.error(`Error in LoyaltyPointController.getById:`, error);
      next(error);
    }
  };

  /**
   * Create new LoyaltyPoint
   */
  public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = (req as any).user?.id || 'system';
      const createdItem = await this.service.create(req.body, userId);
      sendCreated(res, createdItem, `LoyaltyPoint created successfully`);
    } catch (error) {
      logger.error(`Error in LoyaltyPointController.create:`, error);
      next(error);
    }
  };

  /**
   * Update existing LoyaltyPoint by ID
   */
  public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const updatedItem = await this.service.update(id, req.body, userId);
      if (!updatedItem) {
        sendNotFound(res, `LoyaltyPoint with ID ${id} not found`);
        return;
      }
      sendSuccess(res, updatedItem, `LoyaltyPoint updated successfully`);
    } catch (error) {
      logger.error(`Error in LoyaltyPointController.update:`, error);
      next(error);
    }
  };

  /**
   * Delete existing LoyaltyPoint by ID
   */
  public delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const deleted = await this.service.delete(id, userId);
      if (!deleted) {
        sendNotFound(res, `LoyaltyPoint with ID ${id} not found`);
        return;
      }
      sendSuccess(res, { id, deleted: true }, `LoyaltyPoint deleted successfully`);
    } catch (error) {
      logger.error(`Error in LoyaltyPointController.delete:`, error);
      next(error);
    }
  };

  /**
   * Execute bulk operations on loyalty
   */
  public bulkOperation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { action, ids, payload } = req.body;
      const userId = (req as any).user?.id || 'system';
      const result = await this.service.processBulk(action, ids, payload, userId);
      sendSuccess(res, result, `Bulk ${action} on loyalty executed successfully`);
    } catch (error) {
      logger.error(`Error in LoyaltyPointController.bulkOperation:`, error);
      next(error);
    }
  };

  /**
   * Export loyalty dataset
   */
  public exportData = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const format = (req.query.format as string) || 'json';
      const data = await this.service.exportDataset(format, req.query);
      if (format === 'csv') {
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="loyalty_export.csv"`);
        res.status(200).send(data);
        return;
      }
      sendSuccess(res, data, `LoyaltyPoint data exported successfully`);
    } catch (error) {
      logger.error(`Error in LoyaltyPointController.exportData:`, error);
      next(error);
    }
  };

  /**
   * Retrieve aggregate statistics for loyalty
   */
  public getStatistics = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const timeframe = (req.query.timeframe as string) || '30d';
      const stats = await this.service.computeStats(timeframe);
      sendSuccess(res, stats, `LoyaltyPoint statistics computed successfully`);
    } catch (error) {
      logger.error(`Error in LoyaltyPointController.getStatistics:`, error);
      next(error);
    }
  };
}

export const loyaltyController = new LoyaltyPointController();
