import { Request, Response, NextFunction } from 'express';
import { paymentsService } from './payments.service';
import { sendSuccess, sendCreated, sendNotFound, sendBadRequest, sendPaginated } from '../../utils/response';
import { logger } from '../../config/logger';

/**
 * Controller for Payment domain
 * Multi-gateway payment processing (Stripe, PayPal, Razorpay), escrow management, webhook idempotency, refund processing, and financial ledgers
 */
export class PaymentController {
  private service: typeof paymentsService;

  constructor() {
    this.service = paymentsService;
  }

  /**
   * Retrieve list of payments with pagination, filtering, and sorting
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
      sendPaginated(res, result.items, result.pagination, 'Payment list retrieved successfully');
    } catch (error) {
      logger.error(`Error in PaymentController.getAll:`, error);
      next(error);
    }
  };

  /**
   * Retrieve single Payment by ID
   */
  public getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const item = await this.service.findById(id);
      if (!item) {
        sendNotFound(res, `Payment with ID ${id} not found`);
        return;
      }
      sendSuccess(res, item, `Payment details retrieved successfully`);
    } catch (error) {
      logger.error(`Error in PaymentController.getById:`, error);
      next(error);
    }
  };

  /**
   * Create new Payment
   */
  public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = (req as any).user?.id || 'system';
      const createdItem = await this.service.create(req.body, userId);
      sendCreated(res, createdItem, `Payment created successfully`);
    } catch (error) {
      logger.error(`Error in PaymentController.create:`, error);
      next(error);
    }
  };

  /**
   * Update existing Payment by ID
   */
  public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const updatedItem = await this.service.update(id, req.body, userId);
      if (!updatedItem) {
        sendNotFound(res, `Payment with ID ${id} not found`);
        return;
      }
      sendSuccess(res, updatedItem, `Payment updated successfully`);
    } catch (error) {
      logger.error(`Error in PaymentController.update:`, error);
      next(error);
    }
  };

  /**
   * Delete existing Payment by ID
   */
  public delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const deleted = await this.service.delete(id, userId);
      if (!deleted) {
        sendNotFound(res, `Payment with ID ${id} not found`);
        return;
      }
      sendSuccess(res, { id, deleted: true }, `Payment deleted successfully`);
    } catch (error) {
      logger.error(`Error in PaymentController.delete:`, error);
      next(error);
    }
  };

  /**
   * Execute bulk operations on payments
   */
  public bulkOperation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { action, ids, payload } = req.body;
      const userId = (req as any).user?.id || 'system';
      const result = await this.service.processBulk(action, ids, payload, userId);
      sendSuccess(res, result, `Bulk ${action} on payments executed successfully`);
    } catch (error) {
      logger.error(`Error in PaymentController.bulkOperation:`, error);
      next(error);
    }
  };

  /**
   * Export payments dataset
   */
  public exportData = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const format = (req.query.format as string) || 'json';
      const data = await this.service.exportDataset(format, req.query);
      if (format === 'csv') {
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="payments_export.csv"`);
        res.status(200).send(data);
        return;
      }
      sendSuccess(res, data, `Payment data exported successfully`);
    } catch (error) {
      logger.error(`Error in PaymentController.exportData:`, error);
      next(error);
    }
  };

  /**
   * Retrieve aggregate statistics for payments
   */
  public getStatistics = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const timeframe = (req.query.timeframe as string) || '30d';
      const stats = await this.service.computeStats(timeframe);
      sendSuccess(res, stats, `Payment statistics computed successfully`);
    } catch (error) {
      logger.error(`Error in PaymentController.getStatistics:`, error);
      next(error);
    }
  };
}

export const paymentsController = new PaymentController();
