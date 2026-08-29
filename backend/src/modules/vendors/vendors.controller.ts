import { Request, Response, NextFunction } from 'express';
import { vendorsService } from './vendors.service';
import { sendSuccess, sendCreated, sendNotFound, sendBadRequest, sendPaginated } from '../../utils/response';
import { logger } from '../../config/logger';

/**
 * Controller for Vendor domain
 * Multi-vendor marketplace portal, vendor KYC verification, commission settlement calculations, vendor payout schedules, and performance scoring
 */
export class VendorController {
  private service: typeof vendorsService;

  constructor() {
    this.service = vendorsService;
  }

  /**
   * Retrieve list of vendors with pagination, filtering, and sorting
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
      sendPaginated(res, result.items, result.pagination, 'Vendor list retrieved successfully');
    } catch (error) {
      logger.error(`Error in VendorController.getAll:`, error);
      next(error);
    }
  };

  /**
   * Retrieve single Vendor by ID
   */
  public getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const item = await this.service.findById(id);
      if (!item) {
        sendNotFound(res, `Vendor with ID ${id} not found`);
        return;
      }
      sendSuccess(res, item, `Vendor details retrieved successfully`);
    } catch (error) {
      logger.error(`Error in VendorController.getById:`, error);
      next(error);
    }
  };

  /**
   * Create new Vendor
   */
  public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = (req as any).user?.id || 'system';
      const createdItem = await this.service.create(req.body, userId);
      sendCreated(res, createdItem, `Vendor created successfully`);
    } catch (error) {
      logger.error(`Error in VendorController.create:`, error);
      next(error);
    }
  };

  /**
   * Update existing Vendor by ID
   */
  public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const updatedItem = await this.service.update(id, req.body, userId);
      if (!updatedItem) {
        sendNotFound(res, `Vendor with ID ${id} not found`);
        return;
      }
      sendSuccess(res, updatedItem, `Vendor updated successfully`);
    } catch (error) {
      logger.error(`Error in VendorController.update:`, error);
      next(error);
    }
  };

  /**
   * Delete existing Vendor by ID
   */
  public delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const deleted = await this.service.delete(id, userId);
      if (!deleted) {
        sendNotFound(res, `Vendor with ID ${id} not found`);
        return;
      }
      sendSuccess(res, { id, deleted: true }, `Vendor deleted successfully`);
    } catch (error) {
      logger.error(`Error in VendorController.delete:`, error);
      next(error);
    }
  };

  /**
   * Execute bulk operations on vendors
   */
  public bulkOperation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { action, ids, payload } = req.body;
      const userId = (req as any).user?.id || 'system';
      const result = await this.service.processBulk(action, ids, payload, userId);
      sendSuccess(res, result, `Bulk ${action} on vendors executed successfully`);
    } catch (error) {
      logger.error(`Error in VendorController.bulkOperation:`, error);
      next(error);
    }
  };

  /**
   * Export vendors dataset
   */
  public exportData = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const format = (req.query.format as string) || 'json';
      const data = await this.service.exportDataset(format, req.query);
      if (format === 'csv') {
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="vendors_export.csv"`);
        res.status(200).send(data);
        return;
      }
      sendSuccess(res, data, `Vendor data exported successfully`);
    } catch (error) {
      logger.error(`Error in VendorController.exportData:`, error);
      next(error);
    }
  };

  /**
   * Retrieve aggregate statistics for vendors
   */
  public getStatistics = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const timeframe = (req.query.timeframe as string) || '30d';
      const stats = await this.service.computeStats(timeframe);
      sendSuccess(res, stats, `Vendor statistics computed successfully`);
    } catch (error) {
      logger.error(`Error in VendorController.getStatistics:`, error);
      next(error);
    }
  };
}

export const vendorsController = new VendorController();
