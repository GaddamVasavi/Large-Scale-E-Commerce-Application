import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';
import { categoriesRepository } from '../../modules/categories/categories.repository';

/**
 * Query Handler for Categories Domain (CQRS Read Model)
 */
export class CategoriesQueryHandler {
  private static readonly CACHE_KEY_PREFIX = 'cqrs_read:categories:';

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

    const data = await categoriesRepository.findById(query.id);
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
    return await categoriesRepository.findWithPagination(query);
  }
}
