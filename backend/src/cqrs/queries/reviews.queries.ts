import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';
import { reviewsRepository } from '../../modules/reviews/reviews.repository';

/**
 * Query Handler for Reviews Domain (CQRS Read Model)
 */
export class ReviewsQueryHandler {
  private static readonly CACHE_KEY_PREFIX = 'cqrs_read:reviews:';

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

    const data = await reviewsRepository.findById(query.id);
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
    return await reviewsRepository.findWithPagination(query);
  }
}
