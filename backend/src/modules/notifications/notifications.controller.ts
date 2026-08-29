import { Request, Response, NextFunction } from 'express';
import { notificationsService } from './notifications.service';
import { sendSuccess, sendCreated, sendNotFound, sendBadRequest, sendPaginated } from '../../utils/response';
import { logger } from '../../config/logger';

/**
 * Controller for Notification domain
 * Multi-channel notification dispatcher: transactional emails (MJML), SMS alerts (Twilio), push notifications (FCM), and in-app notifications
 */
export class NotificationController {
  private service: typeof notificationsService;

  constructor() {
    this.service = notificationsService;
  }

  /**
   * Retrieve list of notifications with pagination, filtering, and sorting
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
      sendPaginated(res, result.items, result.pagination, 'Notification list retrieved successfully');
    } catch (error) {
      logger.error(`Error in NotificationController.getAll:`, error);
      next(error);
    }
  };

  /**
   * Retrieve single Notification by ID
   */
  public getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const item = await this.service.findById(id);
      if (!item) {
        sendNotFound(res, `Notification with ID ${id} not found`);
        return;
      }
      sendSuccess(res, item, `Notification details retrieved successfully`);
    } catch (error) {
      logger.error(`Error in NotificationController.getById:`, error);
      next(error);
    }
  };

  /**
   * Create new Notification
   */
  public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = (req as any).user?.id || 'system';
      const createdItem = await this.service.create(req.body, userId);
      sendCreated(res, createdItem, `Notification created successfully`);
    } catch (error) {
      logger.error(`Error in NotificationController.create:`, error);
      next(error);
    }
  };

  /**
   * Update existing Notification by ID
   */
  public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const updatedItem = await this.service.update(id, req.body, userId);
      if (!updatedItem) {
        sendNotFound(res, `Notification with ID ${id} not found`);
        return;
      }
      sendSuccess(res, updatedItem, `Notification updated successfully`);
    } catch (error) {
      logger.error(`Error in NotificationController.update:`, error);
      next(error);
    }
  };

  /**
   * Delete existing Notification by ID
   */
  public delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const deleted = await this.service.delete(id, userId);
      if (!deleted) {
        sendNotFound(res, `Notification with ID ${id} not found`);
        return;
      }
      sendSuccess(res, { id, deleted: true }, `Notification deleted successfully`);
    } catch (error) {
      logger.error(`Error in NotificationController.delete:`, error);
      next(error);
    }
  };

  /**
   * Execute bulk operations on notifications
   */
  public bulkOperation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { action, ids, payload } = req.body;
      const userId = (req as any).user?.id || 'system';
      const result = await this.service.processBulk(action, ids, payload, userId);
      sendSuccess(res, result, `Bulk ${action} on notifications executed successfully`);
    } catch (error) {
      logger.error(`Error in NotificationController.bulkOperation:`, error);
      next(error);
    }
  };

  /**
   * Export notifications dataset
   */
  public exportData = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const format = (req.query.format as string) || 'json';
      const data = await this.service.exportDataset(format, req.query);
      if (format === 'csv') {
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="notifications_export.csv"`);
        res.status(200).send(data);
        return;
      }
      sendSuccess(res, data, `Notification data exported successfully`);
    } catch (error) {
      logger.error(`Error in NotificationController.exportData:`, error);
      next(error);
    }
  };

  /**
   * Retrieve aggregate statistics for notifications
   */
  public getStatistics = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const timeframe = (req.query.timeframe as string) || '30d';
      const stats = await this.service.computeStats(timeframe);
      sendSuccess(res, stats, `Notification statistics computed successfully`);
    } catch (error) {
      logger.error(`Error in NotificationController.getStatistics:`, error);
      next(error);
    }
  };
}

export const notificationsController = new NotificationController();
