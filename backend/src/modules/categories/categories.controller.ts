import { Request, Response, NextFunction } from 'express';
import { categoriesService } from './categories.service';
import { sendSuccess, sendCreated, sendNotFound, sendBadRequest, sendPaginated } from '../../utils/response';
import { logger } from '../../config/logger';

/**
 * Controller for Category domain
 * Hierarchical category tree, parent-child taxonomy, facet attributes, and navigation mapping
 */
export class CategoryController {
  private service: typeof categoriesService;

  constructor() {
    this.service = categoriesService;
  }

  /**
   * Retrieve list of categories with pagination, filtering, and sorting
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
      sendPaginated(res, result.items, result.pagination, 'Category list retrieved successfully');
    } catch (error) {
      logger.error(`Error in CategoryController.getAll:`, error);
      next(error);
    }
  };

  /**
   * Retrieve single Category by ID
   */
  public getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const item = await this.service.findById(id);
      if (!item) {
        sendNotFound(res, `Category with ID ${id} not found`);
        return;
      }
      sendSuccess(res, item, `Category details retrieved successfully`);
    } catch (error) {
      logger.error(`Error in CategoryController.getById:`, error);
      next(error);
    }
  };

  /**
   * Create new Category
   */
  public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = (req as any).user?.id || 'system';
      const createdItem = await this.service.create(req.body, userId);
      sendCreated(res, createdItem, `Category created successfully`);
    } catch (error) {
      logger.error(`Error in CategoryController.create:`, error);
      next(error);
    }
  };

  /**
   * Update existing Category by ID
   */
  public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const updatedItem = await this.service.update(id, req.body, userId);
      if (!updatedItem) {
        sendNotFound(res, `Category with ID ${id} not found`);
        return;
      }
      sendSuccess(res, updatedItem, `Category updated successfully`);
    } catch (error) {
      logger.error(`Error in CategoryController.update:`, error);
      next(error);
    }
  };

  /**
   * Delete existing Category by ID
   */
  public delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const deleted = await this.service.delete(id, userId);
      if (!deleted) {
        sendNotFound(res, `Category with ID ${id} not found`);
        return;
      }
      sendSuccess(res, { id, deleted: true }, `Category deleted successfully`);
    } catch (error) {
      logger.error(`Error in CategoryController.delete:`, error);
      next(error);
    }
  };

  /**
   * Execute bulk operations on categories
   */
  public bulkOperation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { action, ids, payload } = req.body;
      const userId = (req as any).user?.id || 'system';
      const result = await this.service.processBulk(action, ids, payload, userId);
      sendSuccess(res, result, `Bulk ${action} on categories executed successfully`);
    } catch (error) {
      logger.error(`Error in CategoryController.bulkOperation:`, error);
      next(error);
    }
  };

  /**
   * Export categories dataset
   */
  public exportData = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const format = (req.query.format as string) || 'json';
      const data = await this.service.exportDataset(format, req.query);
      if (format === 'csv') {
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="categories_export.csv"`);
        res.status(200).send(data);
        return;
      }
      sendSuccess(res, data, `Category data exported successfully`);
    } catch (error) {
      logger.error(`Error in CategoryController.exportData:`, error);
      next(error);
    }
  };

  /**
   * Retrieve aggregate statistics for categories
   */
  public getStatistics = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const timeframe = (req.query.timeframe as string) || '30d';
      const stats = await this.service.computeStats(timeframe);
      sendSuccess(res, stats, `Category statistics computed successfully`);
    } catch (error) {
      logger.error(`Error in CategoryController.getStatistics:`, error);
      next(error);
    }
  };
}

export const categoriesController = new CategoryController();
