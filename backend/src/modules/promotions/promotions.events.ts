import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';

export enum PromotionEventType {
  CREATED = 'promotions:created',
  UPDATED = 'promotions:updated',
  DELETED = 'promotions:deleted',
  STATUS_CHANGED = 'promotions:status_changed',
  PROCESSED = 'promotions:processed',
}

export interface IPromotionEventPayload {
  entityId: string;
  eventType: PromotionEventType;
  timestamp: string;
  actorId?: string;
  metadata?: Record<string, any>;
}

export class PromotionEventPublisher {
  public static async emit(eventType: PromotionEventType, payload: IPromotionEventPayload): Promise<void> {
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

export class PromotionEventListener {
  public static async handle(event: IPromotionEventPayload): Promise<void> {
    logger.info(`Received domain event [${event.eventType}] on Promotion listener`, event);
    // Custom domain processing hook
  }
}
