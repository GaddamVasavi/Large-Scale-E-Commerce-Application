import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';
import { wishlistRepository } from '../../modules/wishlist/wishlist.repository';

/**
 * Query Handler for Wishlist Domain (CQRS Read Model)
 */
export class WishlistQueryHandler {
  private static readonly CACHE_KEY_PREFIX = 'cqrs_read:wishlist:';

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

    const data = await wishlistRepository.findById(query.id);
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
    return await wishlistRepository.findWithPagination(query);
  }
}
