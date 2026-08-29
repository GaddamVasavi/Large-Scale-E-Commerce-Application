import { prisma } from '../../config/database';
import { redisClient } from '../../config/redis';
import { logger } from '../../config/logger';
import { notificationsRepository } from './notifications.repository';

/**
 * Service business logic for Notification
 * Multi-channel notification dispatcher: transactional emails (MJML), SMS alerts (Twilio), push notifications (FCM), and in-app notifications
 */
export class NotificationService {
  private repository: typeof notificationsRepository;
  private readonly CACHE_TTL_SECONDS = 300;
  private readonly CACHE_PREFIX = 'notifications:';

  constructor() {
    this.repository = notificationsRepository;
  }

  /**
   * Query records with pagination and cache acceleration
   */
  public async findAll(params: {
    page: number;
    limit: number;
    sortBy: string;
    sortOrder: 'asc' | 'desc';
    filters: Record<string, any>;
  }) {
    const cacheKey = `${this.CACHE_PREFIX}list:${JSON.stringify(params)}`;
    try {
      const cached = await redisClient.get(cacheKey);
      if (cached) {
        return JSON.parse(cached);
      }
    } catch (err) {
      logger.warn(`Redis get cache failed for ${cacheKey}:`, err);
    }

    const result = await this.repository.findWithPagination(params);

    try {
      await redisClient.set(cacheKey, JSON.stringify(result), 'EX', this.CACHE_TTL_SECONDS);
    } catch (err) {
      logger.warn(`Redis set cache failed for ${cacheKey}:`, err);
    }

    return result;
  }

  /**
   * Find single record by unique identifier
   */
  public async findById(id: string) {
    const cacheKey = `${this.CACHE_PREFIX}${id}`;
    try {
      const cached = await redisClient.get(cacheKey);
      if (cached) {
        return JSON.parse(cached);
      }
    } catch (err) {
      logger.warn(`Redis get item cache failed:`, err);
    }

    const item = await this.repository.findById(id);
    if (item) {
      try {
        await redisClient.set(cacheKey, JSON.stringify(item), 'EX', this.CACHE_TTL_SECONDS);
      } catch (err) {
        logger.warn(`Redis set item cache failed:`, err);
      }
    }
    return item;
  }

  /**
   * Create record and invalidate relevant caches
   */
  public async create(data: Record<string, any>, operatorId: string) {
    logger.info(`Creating Notification triggered by ${operatorId}`, { data });
    
    // Business validation & enrichment
    const sanitizedData = this.sanitizeInput(data);
    const created = await this.repository.create({
      ...sanitizedData,
      createdBy: operatorId,
      createdAt: new Date(),
    });

    await this.invalidateCaches();
    await this.publishEvent('notifications.created', { id: created.id, operatorId, timestamp: new Date() });
    
    return created;
  }

  /**
   * Update record by id
   */
  public async update(id: string, updates: Record<string, any>, operatorId: string) {
    logger.info(`Updating Notification ${id} triggered by ${operatorId}`);
    
    const existing = await this.repository.findById(id);
    if (!existing) {
      return null;
    }

    const sanitizedUpdates = this.sanitizeInput(updates);
    const updated = await this.repository.update(id, {
      ...sanitizedUpdates,
      updatedBy: operatorId,
      updatedAt: new Date(),
    });

    const cacheKey = `${this.CACHE_PREFIX}${id}`;
    try {
      await redisClient.del(cacheKey);
    } catch (err) {
      logger.warn(`Failed to clear cache key ${cacheKey}`);
    }
    await this.invalidateCaches();
    await this.publishEvent('notifications.updated', { id, operatorId, changes: Object.keys(updates) });

    return updated;
  }

  /**
   * Delete record by id
   */
  public async delete(id: string, operatorId: string) {
    logger.info(`Deleting Notification ${id} requested by ${operatorId}`);
    
    const existing = await this.repository.findById(id);
    if (!existing) {
      return false;
    }

    await this.repository.delete(id);
    await this.invalidateCaches();
    await this.publishEvent('notifications.deleted', { id, operatorId });

    return true;
  }

  /**
   * Bulk operational tasks
   */
  public async processBulk(action: string, ids: string[], payload: any, operatorId: string) {
    logger.info(`Processing bulk ${action} on ${ids.length} notifications items by ${operatorId}`);
    const results = [];
    for (const id of ids) {
      try {
        if (action === 'delete') {
          await this.delete(id, operatorId);
          results.push({ id, status: 'SUCCESS' });
        } else if (action === 'update') {
          await this.update(id, payload, operatorId);
          results.push({ id, status: 'SUCCESS' });
        } else {
          results.push({ id, status: 'UNKNOWN_ACTION' });
        }
      } catch (err: any) {
        results.push({ id, status: 'FAILED', error: err.message });
      }
    }
    await this.invalidateCaches();
    return { total: ids.length, action, results };
  }

  /**
   * Compute aggregate analytics & telemetry
   */
  public async computeStats(timeframe: string) {
    return await this.repository.aggregateMetrics(timeframe);
  }

  /**
   * Export dataset to specific formats
   */
  public async exportDataset(format: string, filters: Record<string, any>) {
    const allRecords = await this.repository.findAllRaw(filters);
    if (format === 'csv') {
      return this.convertToCsv(allRecords);
    }
    return allRecords;
  }

  /**
   * Invalidate domain level caches
   */
  private async invalidateCaches(): Promise<void> {
    try {
      const keys = await redisClient.keys(`${this.CACHE_PREFIX}*`);
      if (keys.length > 0) {
        await redisClient.del(...keys);
      }
    } catch (err) {
      logger.warn(`Failed bulk cache invalidation for prefix ${this.CACHE_PREFIX}:`, err);
    }
  }

  /**
   * Publish asynchronous event to Redis pub/sub or event bus
   */
  private async publishEvent(topic: string, message: Record<string, any>): Promise<void> {
    try {
      await redisClient.publish(topic, JSON.stringify(message));
    } catch (err) {
      logger.warn(`Failed to publish event to topic ${topic}:`, err);
    }
  }

  /**
   * Input sanitization helper
   */
  private sanitizeInput(input: Record<string, any>): Record<string, any> {
    const clean: Record<string, any> = {};
    for (const [key, value] of Object.entries(input)) {
      if (value !== undefined && value !== null) {
        if (typeof value === 'string') {
          clean[key] = value.trim();
        } else {
          clean[key] = value;
        }
      }
    }
    return clean;
  }

  /**
   * Simple CSV converter helper
   */
  private convertToCsv(data: any[]): string {
    if (!data || data.length === 0) return '';
    const headers = Object.keys(data[0]);
    const rows = data.map(item => headers.map(h => JSON.stringify(item[h] ?? '')).join(','));
    return [headers.join(','), ...rows].join('\n');
  }
}

export const notificationsService = new NotificationService();
