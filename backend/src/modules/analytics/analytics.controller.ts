import { Request, Response, NextFunction } from 'express';
import { analyticsService } from './analytics.service';
import { sendSuccess, sendCreated, sendNotFound, sendBadRequest, sendPaginated } from '../../utils/response';
import { logger } from '../../config/logger';

/**
 * Controller for Analytics domain
 * E-commerce business metrics, sales funnels, cohort retention analysis, customer lifetime value (LTV), and automated PDF/CSV report exports
 */
export class AnalyticsController {
  private service: typeof analyticsService;

  constructor() {
    this.service = analyticsService;
  }

  /**
   * Retrieve list of analytics with pagination, filtering, and sorting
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
      sendPaginated(res, result.items, result.pagination, 'Analytics list retrieved successfully');
    } catch (error) {
      logger.error(`Error in AnalyticsController.getAll:`, error);
      next(error);
    }
  };

  /**
   * Retrieve single Analytics by ID
   */
  public getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const item = await this.service.findById(id);
      if (!item) {
        sendNotFound(res, `Analytics with ID ${id} not found`);
        return;
      }
      sendSuccess(res, item, `Analytics details retrieved successfully`);
    } catch (error) {
      logger.error(`Error in AnalyticsController.getById:`, error);
      next(error);
    }
  };

  /**
   * Create new Analytics
   */
  public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = (req as any).user?.id || 'system';
      const createdItem = await this.service.create(req.body, userId);
      sendCreated(res, createdItem, `Analytics created successfully`);
    } catch (error) {
      logger.error(`Error in AnalyticsController.create:`, error);
      next(error);
    }
  };

  /**
   * Update existing Analytics by ID
   */
  public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const updatedItem = await this.service.update(id, req.body, userId);
      if (!updatedItem) {
        sendNotFound(res, `Analytics with ID ${id} not found`);
        return;
      }
      sendSuccess(res, updatedItem, `Analytics updated successfully`);
    } catch (error) {
      logger.error(`Error in AnalyticsController.update:`, error);
      next(error);
    }
  };

  /**
   * Delete existing Analytics by ID
   */
  public delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const deleted = await this.service.delete(id, userId);
      if (!deleted) {
        sendNotFound(res, `Analytics with ID ${id} not found`);
        return;
      }
      sendSuccess(res, { id, deleted: true }, `Analytics deleted successfully`);
    } catch (error) {
      logger.error(`Error in AnalyticsController.delete:`, error);
      next(error);
    }
  };

  /**
   * Execute bulk operations on analytics
   */
  public bulkOperation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { action, ids, payload } = req.body;
      const userId = (req as any).user?.id || 'system';
      const result = await this.service.processBulk(action, ids, payload, userId);
      sendSuccess(res, result, `Bulk ${action} on analytics executed successfully`);
    } catch (error) {
      logger.error(`Error in AnalyticsController.bulkOperation:`, error);
      next(error);
    }
  };

  /**
   * Export analytics dataset
   */
  public exportData = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const format = (req.query.format as string) || 'json';
      const data = await this.service.exportDataset(format, req.query);
      if (format === 'csv') {
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="analytics_export.csv"`);
        res.status(200).send(data);
        return;
      }
      sendSuccess(res, data, `Analytics data exported successfully`);
    } catch (error) {
      logger.error(`Error in AnalyticsController.exportData:`, error);
      next(error);
    }
  };

  /**
   * Retrieve aggregate statistics for analytics
   */
  public getStatistics = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const timeframe = (req.query.timeframe as string) || '30d';
      const stats = await this.service.computeStats(timeframe);
      sendSuccess(res, stats, `Analytics statistics computed successfully`);
    } catch (error) {
      logger.error(`Error in AnalyticsController.getStatistics:`, error);
      next(error);
    }
  };
}

export const analyticsController = new AnalyticsController();
