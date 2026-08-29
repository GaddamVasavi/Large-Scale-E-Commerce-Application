import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';

export enum OrderEventType {
  CREATED = 'orders:created',
  UPDATED = 'orders:updated',
  DELETED = 'orders:deleted',
  STATUS_CHANGED = 'orders:status_changed',
  PROCESSED = 'orders:processed',
}

export interface IOrderEventPayload {
  entityId: string;
  eventType: OrderEventType;
  timestamp: string;
  actorId?: string;
  metadata?: Record<string, any>;
}

export class OrderEventPublisher {
  public static async emit(eventType: OrderEventType, payload: IOrderEventPayload): Promise<void> {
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

export class OrderEventListener {
  public static async handle(event: IOrderEventPayload): Promise<void> {
    logger.info(`Received domain event [${event.eventType}] on Order listener`, event);
    // Custom domain processing hook
  }
}
