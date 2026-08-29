import Redis from 'ioredis';
import { env } from './env';
import { logger } from './logger';

export const redis = new Redis(env.REDIS_URL, {
  retryStrategy(times) {
    const delay = Math.min(times * 50, 2000);
    return delay;
  },
  maxRetriesPerRequest: 3,
});

redis.on('connect', () => {
  logger.info('Connected to Redis successfully');
});

redis.on('error', (err) => {
  logger.error('Redis connection error:', err);
});

export const redisHelpers = {
  get: async (key: string): Promise<string | null> => {
    return await redis.get(key);
  },
  
  set: async (key: string, value: string, ttlSeconds?: number): Promise<'OK'> => {
    if (ttlSeconds) {
      return await redis.set(key, value, 'EX', ttlSeconds);
    }
    return await redis.set(key, value);
  },
  
  del: async (key: string): Promise<number> => {
    return await redis.del(key);
  },
  
  exists: async (key: string): Promise<number> => {
    return await redis.exists(key);
  },

  setex: async (key: string, ttlSeconds: number, value: string): Promise<'OK'> => {
    return await redis.setex(key, ttlSeconds, value);
  }
};

export const closeRedis = async () => {
  await redis.quit();
};
