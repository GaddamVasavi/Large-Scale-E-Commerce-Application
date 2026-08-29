import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';

export enum CartEventType {
  CREATED = 'cart:created',
  UPDATED = 'cart:updated',
  DELETED = 'cart:deleted',
  STATUS_CHANGED = 'cart:status_changed',
  PROCESSED = 'cart:processed',
}

export interface ICartEventPayload {
  entityId: string;
  eventType: CartEventType;
  timestamp: string;
  actorId?: string;
  metadata?: Record<string, any>;
}

export class CartEventPublisher {
  public static async emit(eventType: CartEventType, payload: ICartEventPayload): Promise<void> {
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

export class CartEventListener {
  public static async handle(event: ICartEventPayload): Promise<void> {
    logger.info(`Received domain event [${event.eventType}] on Cart listener`, event);
    // Custom domain processing hook
  }
}
