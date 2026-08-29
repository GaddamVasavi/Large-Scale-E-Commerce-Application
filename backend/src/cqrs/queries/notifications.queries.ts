import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';
import { notificationsRepository } from '../../modules/notifications/notifications.repository';

/**
 * Query Handler for Notifications Domain (CQRS Read Model)
 */
export class NotificationsQueryHandler {
  private static readonly CACHE_KEY_PREFIX = 'cqrs_read:notifications:';

  public static async executeGetById(query: { id: string; bypassCache?: boolean }): Promise<any> {
    const cacheKey = `${this.CACHE_KEY_PREFIX}${query.id}`;
    
    if (!query.bypassCache) {
      try {
        const cached = await redisClient.get(cacheKey);
        if (cached) return JSON.parse(cached);
      } catch (err) {
        logger.warn(`Redis read cache miss or error:`, err);
      }
    }

    const data = await notificationsRepository.findById(query.id);
    if (data) {
      try {
        await redisClient.set(cacheKey, JSON.stringify(data), 'EX', 300);
      } catch (err) {
        logger.warn(`Redis write cache error:`, err);
      }
    }
    return data;
  }

  public static async executePaginatedQuery(query: {
    page: number;
    limit: number;
    sortBy: string;
    sortOrder: 'asc' | 'desc';
    filters: Record<string, any>;
  }): Promise<any> {
    return await notificationsRepository.findWithPagination(query);
  }
}
