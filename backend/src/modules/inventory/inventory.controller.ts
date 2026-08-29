import { Request, Response, NextFunction } from 'express';
import { inventoryService } from './inventory.service';
import { sendSuccess, sendCreated, sendNotFound, sendBadRequest, sendPaginated } from '../../utils/response';
import { logger } from '../../config/logger';

/**
 * Controller for Inventory domain
 * Warehouse inventory tracking, multi-location stock levels, stock reservation, restock threshold triggers, and transfer ledger
 */
export class InventoryController {
  private service: typeof inventoryService;

  constructor() {
    this.service = inventoryService;
  }

  /**
   * Retrieve list of inventory with pagination, filtering, and sorting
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
      sendPaginated(res, result.items, result.pagination, 'Inventory list retrieved successfully');
    } catch (error) {
      logger.error(`Error in InventoryController.getAll:`, error);
      next(error);
    }
  };

  /**
   * Retrieve single Inventory by ID
   */
  public getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const item = await this.service.findById(id);
      if (!item) {
        sendNotFound(res, `Inventory with ID ${id} not found`);
        return;
      }
      sendSuccess(res, item, `Inventory details retrieved successfully`);
    } catch (error) {
      logger.error(`Error in InventoryController.getById:`, error);
      next(error);
    }
  };

  /**
   * Create new Inventory
   */
  public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = (req as any).user?.id || 'system';
      const createdItem = await this.service.create(req.body, userId);
      sendCreated(res, createdItem, `Inventory created successfully`);
    } catch (error) {
      logger.error(`Error in InventoryController.create:`, error);
      next(error);
    }
  };

  /**
   * Update existing Inventory by ID
   */
  public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const updatedItem = await this.service.update(id, req.body, userId);
      if (!updatedItem) {
        sendNotFound(res, `Inventory with ID ${id} not found`);
        return;
      }
      sendSuccess(res, updatedItem, `Inventory updated successfully`);
    } catch (error) {
      logger.error(`Error in InventoryController.update:`, error);
      next(error);
    }
  };

  /**
   * Delete existing Inventory by ID
   */
  public delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const deleted = await this.service.delete(id, userId);
      if (!deleted) {
        sendNotFound(res, `Inventory with ID ${id} not found`);
        return;
      }
      sendSuccess(res, { id, deleted: true }, `Inventory deleted successfully`);
    } catch (error) {
      logger.error(`Error in InventoryController.delete:`, error);
      next(error);
    }
  };

  /**
   * Execute bulk operations on inventory
   */
  public bulkOperation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { action, ids, payload } = req.body;
      const userId = (req as any).user?.id || 'system';
      const result = await this.service.processBulk(action, ids, payload, userId);
      sendSuccess(res, result, `Bulk ${action} on inventory executed successfully`);
    } catch (error) {
      logger.error(`Error in InventoryController.bulkOperation:`, error);
      next(error);
    }
  };

  /**
   * Export inventory dataset
   */
  public exportData = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const format = (req.query.format as string) || 'json';
      const data = await this.service.exportDataset(format, req.query);
      if (format === 'csv') {
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="inventory_export.csv"`);
        res.status(200).send(data);
        return;
      }
      sendSuccess(res, data, `Inventory data exported successfully`);
    } catch (error) {
      logger.error(`Error in InventoryController.exportData:`, error);
      next(error);
    }
  };

  /**
   * Retrieve aggregate statistics for inventory
   */
  public getStatistics = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const timeframe = (req.query.timeframe as string) || '30d';
      const stats = await this.service.computeStats(timeframe);
      sendSuccess(res, stats, `Inventory statistics computed successfully`);
    } catch (error) {
      logger.error(`Error in InventoryController.getStatistics:`, error);
      next(error);
    }
  };
}

export const inventoryController = new InventoryController();
