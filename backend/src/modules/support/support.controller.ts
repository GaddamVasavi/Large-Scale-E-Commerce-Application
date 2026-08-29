import { Request, Response, NextFunction } from 'express';
import { supportService } from './support.service';
import { sendSuccess, sendCreated, sendNotFound, sendBadRequest, sendPaginated } from '../../utils/response';
import { logger } from '../../config/logger';

/**
 * Controller for SupportTicket domain
 * Customer support ticketing system, SLA tracking, agent assignment, automated canned responses, and ticket resolution satisfaction
 */
export class SupportTicketController {
  private service: typeof supportService;

  constructor() {
    this.service = supportService;
  }

  /**
   * Retrieve list of support with pagination, filtering, and sorting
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
      sendPaginated(res, result.items, result.pagination, 'SupportTicket list retrieved successfully');
    } catch (error) {
      logger.error(`Error in SupportTicketController.getAll:`, error);
      next(error);
    }
  };

  /**
   * Retrieve single SupportTicket by ID
   */
  public getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const item = await this.service.findById(id);
      if (!item) {
        sendNotFound(res, `SupportTicket with ID ${id} not found`);
        return;
      }
      sendSuccess(res, item, `SupportTicket details retrieved successfully`);
    } catch (error) {
      logger.error(`Error in SupportTicketController.getById:`, error);
      next(error);
    }
  };

  /**
   * Create new SupportTicket
   */
  public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = (req as any).user?.id || 'system';
      const createdItem = await this.service.create(req.body, userId);
      sendCreated(res, createdItem, `SupportTicket created successfully`);
    } catch (error) {
      logger.error(`Error in SupportTicketController.create:`, error);
      next(error);
    }
  };

  /**
   * Update existing SupportTicket by ID
   */
  public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const updatedItem = await this.service.update(id, req.body, userId);
      if (!updatedItem) {
        sendNotFound(res, `SupportTicket with ID ${id} not found`);
        return;
      }
      sendSuccess(res, updatedItem, `SupportTicket updated successfully`);
    } catch (error) {
      logger.error(`Error in SupportTicketController.update:`, error);
      next(error);
    }
  };

  /**
   * Delete existing SupportTicket by ID
   */
  public delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const deleted = await this.service.delete(id, userId);
      if (!deleted) {
        sendNotFound(res, `SupportTicket with ID ${id} not found`);
        return;
      }
      sendSuccess(res, { id, deleted: true }, `SupportTicket deleted successfully`);
    } catch (error) {
      logger.error(`Error in SupportTicketController.delete:`, error);
      next(error);
    }
  };

  /**
   * Execute bulk operations on support
   */
  public bulkOperation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { action, ids, payload } = req.body;
      const userId = (req as any).user?.id || 'system';
      const result = await this.service.processBulk(action, ids, payload, userId);
      sendSuccess(res, result, `Bulk ${action} on support executed successfully`);
    } catch (error) {
      logger.error(`Error in SupportTicketController.bulkOperation:`, error);
      next(error);
    }
  };

  /**
   * Export support dataset
   */
  public exportData = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const format = (req.query.format as string) || 'json';
      const data = await this.service.exportDataset(format, req.query);
      if (format === 'csv') {
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="support_export.csv"`);
        res.status(200).send(data);
        return;
      }
      sendSuccess(res, data, `SupportTicket data exported successfully`);
    } catch (error) {
      logger.error(`Error in SupportTicketController.exportData:`, error);
      next(error);
    }
  };

  /**
   * Retrieve aggregate statistics for support
   */
  public getStatistics = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const timeframe = (req.query.timeframe as string) || '30d';
      const stats = await this.service.computeStats(timeframe);
      sendSuccess(res, stats, `SupportTicket statistics computed successfully`);
    } catch (error) {
      logger.error(`Error in SupportTicketController.getStatistics:`, error);
      next(error);
    }
  };
}

export const supportController = new SupportTicketController();
