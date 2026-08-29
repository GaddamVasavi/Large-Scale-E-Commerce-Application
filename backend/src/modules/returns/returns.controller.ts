import { Request, Response, NextFunction } from 'express';
import { returnsService } from './returns.service';
import { sendSuccess, sendCreated, sendNotFound, sendBadRequest, sendPaginated } from '../../utils/response';
import { logger } from '../../config/logger';

/**
 * Controller for Return domain
 * Return merchandise authorization (RMA), return item inspection, automated refund triggers, and customer return tracking
 */
export class ReturnController {
  private service: typeof returnsService;

  constructor() {
    this.service = returnsService;
  }

  /**
   * Retrieve list of returns with pagination, filtering, and sorting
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
      sendPaginated(res, result.items, result.pagination, 'Return list retrieved successfully');
    } catch (error) {
      logger.error(`Error in ReturnController.getAll:`, error);
      next(error);
    }
  };

  /**
   * Retrieve single Return by ID
   */
  public getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const item = await this.service.findById(id);
      if (!item) {
        sendNotFound(res, `Return with ID ${id} not found`);
        return;
      }
      sendSuccess(res, item, `Return details retrieved successfully`);
    } catch (error) {
      logger.error(`Error in ReturnController.getById:`, error);
      next(error);
    }
  };

  /**
   * Create new Return
   */
  public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = (req as any).user?.id || 'system';
      const createdItem = await this.service.create(req.body, userId);
      sendCreated(res, createdItem, `Return created successfully`);
    } catch (error) {
      logger.error(`Error in ReturnController.create:`, error);
      next(error);
    }
  };

  /**
   * Update existing Return by ID
   */
  public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const updatedItem = await this.service.update(id, req.body, userId);
      if (!updatedItem) {
        sendNotFound(res, `Return with ID ${id} not found`);
        return;
      }
      sendSuccess(res, updatedItem, `Return updated successfully`);
    } catch (error) {
      logger.error(`Error in ReturnController.update:`, error);
      next(error);
    }
  };

  /**
   * Delete existing Return by ID
   */
  public delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const deleted = await this.service.delete(id, userId);
      if (!deleted) {
        sendNotFound(res, `Return with ID ${id} not found`);
        return;
      }
      sendSuccess(res, { id, deleted: true }, `Return deleted successfully`);
    } catch (error) {
      logger.error(`Error in ReturnController.delete:`, error);
      next(error);
    }
  };

  /**
   * Execute bulk operations on returns
   */
  public bulkOperation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { action, ids, payload } = req.body;
      const userId = (req as any).user?.id || 'system';
      const result = await this.service.processBulk(action, ids, payload, userId);
      sendSuccess(res, result, `Bulk ${action} on returns executed successfully`);
    } catch (error) {
      logger.error(`Error in ReturnController.bulkOperation:`, error);
      next(error);
    }
  };

  /**
   * Export returns dataset
   */
  public exportData = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const format = (req.query.format as string) || 'json';
      const data = await this.service.exportDataset(format, req.query);
      if (format === 'csv') {
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="returns_export.csv"`);
        res.status(200).send(data);
        return;
      }
      sendSuccess(res, data, `Return data exported successfully`);
    } catch (error) {
      logger.error(`Error in ReturnController.exportData:`, error);
      next(error);
    }
  };

  /**
   * Retrieve aggregate statistics for returns
   */
  public getStatistics = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const timeframe = (req.query.timeframe as string) || '30d';
      const stats = await this.service.computeStats(timeframe);
      sendSuccess(res, stats, `Return statistics computed successfully`);
    } catch (error) {
      logger.error(`Error in ReturnController.getStatistics:`, error);
      next(error);
    }
  };
}

export const returnsController = new ReturnController();
