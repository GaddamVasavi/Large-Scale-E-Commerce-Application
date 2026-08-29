import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';

export enum ProductEventType {
  CREATED = 'products:created',
  UPDATED = 'products:updated',
  DELETED = 'products:deleted',
  STATUS_CHANGED = 'products:status_changed',
  PROCESSED = 'products:processed',
}

export interface IProductEventPayload {
  entityId: string;
  eventType: ProductEventType;
  timestamp: string;
  actorId?: string;
  metadata?: Record<string, any>;
}

export class ProductEventPublisher {
  public static async emit(eventType: ProductEventType, payload: IProductEventPayload): Promise<void> {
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

export class ProductEventListener {
  public static async handle(event: IProductEventPayload): Promise<void> {
    logger.info(`Received domain event [${event.eventType}] on Product listener`, event);
    // Custom domain processing hook
  }
}
