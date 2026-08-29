import { Request, Response, NextFunction } from 'express';
import { reviewsService } from './reviews.service';
import { sendSuccess, sendCreated, sendNotFound, sendBadRequest, sendPaginated } from '../../utils/response';
import { logger } from '../../config/logger';

/**
 * Controller for Review domain
 * Verified buyer product reviews, rating aggregations, moderation queue, sentiment analysis tagging, and helpful vote tracking
 */
export class ReviewController {
  private service: typeof reviewsService;

  constructor() {
    this.service = reviewsService;
  }

  /**
   * Retrieve list of reviews with pagination, filtering, and sorting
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
      sendPaginated(res, result.items, result.pagination, 'Review list retrieved successfully');
    } catch (error) {
      logger.error(`Error in ReviewController.getAll:`, error);
      next(error);
    }
  };

  /**
   * Retrieve single Review by ID
   */
  public getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const item = await this.service.findById(id);
      if (!item) {
        sendNotFound(res, `Review with ID ${id} not found`);
        return;
      }
      sendSuccess(res, item, `Review details retrieved successfully`);
    } catch (error) {
      logger.error(`Error in ReviewController.getById:`, error);
      next(error);
    }
  };

  /**
   * Create new Review
   */
  public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = (req as any).user?.id || 'system';
      const createdItem = await this.service.create(req.body, userId);
      sendCreated(res, createdItem, `Review created successfully`);
    } catch (error) {
      logger.error(`Error in ReviewController.create:`, error);
      next(error);
    }
  };

  /**
   * Update existing Review by ID
   */
  public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const updatedItem = await this.service.update(id, req.body, userId);
      if (!updatedItem) {
        sendNotFound(res, `Review with ID ${id} not found`);
        return;
      }
      sendSuccess(res, updatedItem, `Review updated successfully`);
    } catch (error) {
      logger.error(`Error in ReviewController.update:`, error);
      next(error);
    }
  };

  /**
   * Delete existing Review by ID
   */
  public delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const deleted = await this.service.delete(id, userId);
      if (!deleted) {
        sendNotFound(res, `Review with ID ${id} not found`);
        return;
      }
      sendSuccess(res, { id, deleted: true }, `Review deleted successfully`);
    } catch (error) {
      logger.error(`Error in ReviewController.delete:`, error);
      next(error);
    }
  };

  /**
   * Execute bulk operations on reviews
   */
  public bulkOperation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { action, ids, payload } = req.body;
      const userId = (req as any).user?.id || 'system';
      const result = await this.service.processBulk(action, ids, payload, userId);
      sendSuccess(res, result, `Bulk ${action} on reviews executed successfully`);
    } catch (error) {
      logger.error(`Error in ReviewController.bulkOperation:`, error);
      next(error);
    }
  };

  /**
   * Export reviews dataset
   */
  public exportData = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const format = (req.query.format as string) || 'json';
      const data = await this.service.exportDataset(format, req.query);
      if (format === 'csv') {
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="reviews_export.csv"`);
        res.status(200).send(data);
        return;
      }
      sendSuccess(res, data, `Review data exported successfully`);
    } catch (error) {
      logger.error(`Error in ReviewController.exportData:`, error);
      next(error);
    }
  };

  /**
   * Retrieve aggregate statistics for reviews
   */
  public getStatistics = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const timeframe = (req.query.timeframe as string) || '30d';
      const stats = await this.service.computeStats(timeframe);
      sendSuccess(res, stats, `Review statistics computed successfully`);
    } catch (error) {
      logger.error(`Error in ReviewController.getStatistics:`, error);
      next(error);
    }
  };
}

export const reviewsController = new ReviewController();
