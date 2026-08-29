import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';

export enum CategoryEventType {
  CREATED = 'categories:created',
  UPDATED = 'categories:updated',
  DELETED = 'categories:deleted',
  STATUS_CHANGED = 'categories:status_changed',
  PROCESSED = 'categories:processed',
}

export interface ICategoryEventPayload {
  entityId: string;
  eventType: CategoryEventType;
  timestamp: string;
  actorId?: string;
  metadata?: Record<string, any>;
}

export class CategoryEventPublisher {
  public static async emit(eventType: CategoryEventType, payload: ICategoryEventPayload): Promise<void> {
    try {
      const message = JSON.stringify({
        ...payload,
        emittedAt: new Date().toISOString(),
      });
      await redisClient.publish(eventType, message);
      logger.info(`Emitted domain event [${eventType}] for entity ${payload.entityId}`);
    } catch (error) {
      logger.error(`Failed to emit domain event [${eventType}]:`, error);
    }
  }
}

export class CategoryEventListener {
  public static async handle(event: ICategoryEventPayload): Promise<void> {
    logger.info(`Received domain event [${event.eventType}] on Category listener`, event);
    // Custom domain processing hook
  }
}
