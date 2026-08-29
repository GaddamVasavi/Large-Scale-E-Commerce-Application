import { Request, Response, NextFunction } from 'express';
import { fulfillmentService } from './fulfillment.service';
import { sendSuccess, sendCreated, sendNotFound, sendBadRequest, sendPaginated } from '../../utils/response';
import { logger } from '../../config/logger';

/**
 * Controller for Fulfillment domain
 * Shipping carrier integrations (FedEx, UPS, DHL), tracking number generation, shipping manifests, and delivery status updates
 */
export class FulfillmentController {
  private service: typeof fulfillmentService;

  constructor() {
    this.service = fulfillmentService;
  }

  /**
   * Retrieve list of fulfillment with pagination, filtering, and sorting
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
      sendPaginated(res, result.items, result.pagination, 'Fulfillment list retrieved successfully');
    } catch (error) {
      logger.error(`Error in FulfillmentController.getAll:`, error);
      next(error);
    }
  };

  /**
   * Retrieve single Fulfillment by ID
   */
  public getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const item = await this.service.findById(id);
      if (!item) {
        sendNotFound(res, `Fulfillment with ID ${id} not found`);
        return;
      }
      sendSuccess(res, item, `Fulfillment details retrieved successfully`);
    } catch (error) {
      logger.error(`Error in FulfillmentController.getById:`, error);
      next(error);
    }
  };

  /**
   * Create new Fulfillment
   */
  public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = (req as any).user?.id || 'system';
      const createdItem = await this.service.create(req.body, userId);
      sendCreated(res, createdItem, `Fulfillment created successfully`);
    } catch (error) {
      logger.error(`Error in FulfillmentController.create:`, error);
      next(error);
    }
  };

  /**
   * Update existing Fulfillment by ID
   */
  public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const updatedItem = await this.service.update(id, req.body, userId);
      if (!updatedItem) {
        sendNotFound(res, `Fulfillment with ID ${id} not found`);
        return;
      }
      sendSuccess(res, updatedItem, `Fulfillment updated successfully`);
    } catch (error) {
      logger.error(`Error in FulfillmentController.update:`, error);
      next(error);
    }
  };

  /**
   * Delete existing Fulfillment by ID
   */
  public delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const deleted = await this.service.delete(id, userId);
      if (!deleted) {
        sendNotFound(res, `Fulfillment with ID ${id} not found`);
        return;
      }
      sendSuccess(res, { id, deleted: true }, `Fulfillment deleted successfully`);
    } catch (error) {
      logger.error(`Error in FulfillmentController.delete:`, error);
      next(error);
    }
  };

  /**
   * Execute bulk operations on fulfillment
   */
  public bulkOperation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { action, ids, payload } = req.body;
      const userId = (req as any).user?.id || 'system';
      const result = await this.service.processBulk(action, ids, payload, userId);
      sendSuccess(res, result, `Bulk ${action} on fulfillment executed successfully`);
    } catch (error) {
      logger.error(`Error in FulfillmentController.bulkOperation:`, error);
      next(error);
    }
  };

  /**
   * Export fulfillment dataset
   */
  public exportData = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const format = (req.query.format as string) || 'json';
      const data = await this.service.exportDataset(format, req.query);
      if (format === 'csv') {
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="fulfillment_export.csv"`);
        res.status(200).send(data);
        return;
      }
      sendSuccess(res, data, `Fulfillment data exported successfully`);
    } catch (error) {
      logger.error(`Error in FulfillmentController.exportData:`, error);
      next(error);
    }
  };

  /**
   * Retrieve aggregate statistics for fulfillment
   */
  public getStatistics = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const timeframe = (req.query.timeframe as string) || '30d';
      const stats = await this.service.computeStats(timeframe);
      sendSuccess(res, stats, `Fulfillment statistics computed successfully`);
    } catch (error) {
      logger.error(`Error in FulfillmentController.getStatistics:`, error);
      next(error);
    }
  };
}

export const fulfillmentController = new FulfillmentController();
