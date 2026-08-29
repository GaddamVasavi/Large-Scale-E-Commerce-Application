import { Request, Response, NextFunction } from 'express';
import { auditService } from './audit.service';
import { sendSuccess, sendCreated, sendNotFound, sendBadRequest, sendPaginated } from '../../utils/response';
import { logger } from '../../config/logger';

/**
 * Controller for Audit domain
 * Immutable system audit logging, security event tracking, compliance reporting, administrative change history, and anomalous access detection
 */
export class AuditController {
  private service: typeof auditService;

  constructor() {
    this.service = auditService;
  }

  /**
   * Retrieve list of audit with pagination, filtering, and sorting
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
      sendPaginated(res, result.items, result.pagination, 'Audit list retrieved successfully');
    } catch (error) {
      logger.error(`Error in AuditController.getAll:`, error);
      next(error);
    }
  };

  /**
   * Retrieve single Audit by ID
   */
  public getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const item = await this.service.findById(id);
      if (!item) {
        sendNotFound(res, `Audit with ID ${id} not found`);
        return;
      }
      sendSuccess(res, item, `Audit details retrieved successfully`);
    } catch (error) {
      logger.error(`Error in AuditController.getById:`, error);
      next(error);
    }
  };

  /**
   * Create new Audit
   */
  public create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = (req as any).user?.id || 'system';
      const createdItem = await this.service.create(req.body, userId);
      sendCreated(res, createdItem, `Audit created successfully`);
    } catch (error) {
      logger.error(`Error in AuditController.create:`, error);
      next(error);
    }
  };

  /**
   * Update existing Audit by ID
   */
  public update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const updatedItem = await this.service.update(id, req.body, userId);
      if (!updatedItem) {
        sendNotFound(res, `Audit with ID ${id} not found`);
        return;
      }
      sendSuccess(res, updatedItem, `Audit updated successfully`);
    } catch (error) {
      logger.error(`Error in AuditController.update:`, error);
      next(error);
    }
  };

  /**
   * Delete existing Audit by ID
   */
  public delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = (req as any).user?.id || 'system';
      const deleted = await this.service.delete(id, userId);
      if (!deleted) {
        sendNotFound(res, `Audit with ID ${id} not found`);
        return;
      }
      sendSuccess(res, { id, deleted: true }, `Audit deleted successfully`);
    } catch (error) {
      logger.error(`Error in AuditController.delete:`, error);
      next(error);
    }
  };

  /**
   * Execute bulk operations on audit
   */
  public bulkOperation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { action, ids, payload } = req.body;
      const userId = (req as any).user?.id || 'system';
      const result = await this.service.processBulk(action, ids, payload, userId);
      sendSuccess(res, result, `Bulk ${action} on audit executed successfully`);
    } catch (error) {
      logger.error(`Error in AuditController.bulkOperation:`, error);
      next(error);
    }
  };

  /**
   * Export audit dataset
   */
  public exportData = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const format = (req.query.format as string) || 'json';
      const data = await this.service.exportDataset(format, req.query);
      if (format === 'csv') {
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="audit_export.csv"`);
        res.status(200).send(data);
        return;
      }
      sendSuccess(res, data, `Audit data exported successfully`);
    } catch (error) {
      logger.error(`Error in AuditController.exportData:`, error);
      next(error);
    }
  };

  /**
   * Retrieve aggregate statistics for audit
   */
  public getStatistics = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const timeframe = (req.query.timeframe as string) || '30d';
      const stats = await this.service.computeStats(timeframe);
      sendSuccess(res, stats, `Audit statistics computed successfully`);
    } catch (error) {
      logger.error(`Error in AuditController.getStatistics:`, error);
      next(error);
    }
  };
}

export const auditController = new AuditController();
