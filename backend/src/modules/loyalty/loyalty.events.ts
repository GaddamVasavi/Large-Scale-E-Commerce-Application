import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';

export enum LoyaltyPointEventType {
  CREATED = 'loyalty:created',
  UPDATED = 'loyalty:updated',
  DELETED = 'loyalty:deleted',
  STATUS_CHANGED = 'loyalty:status_changed',
  PROCESSED = 'loyalty:processed',
}

export interface ILoyaltyPointEventPayload {
  entityId: string;
  eventType: LoyaltyPointEventType;
  timestamp: string;
  actorId?: string;
  metadata?: Record<string, any>;
}

export class LoyaltyPointEventPublisher {
  public static async emit(eventType: LoyaltyPointEventType, payload: ILoyaltyPointEventPayload): Promise<void> {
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

export class LoyaltyPointEventListener {
  public static async handle(event: ILoyaltyPointEventPayload): Promise<void> {
    logger.info(`Received domain event [${event.eventType}] on LoyaltyPoint listener`, event);
    // Custom domain processing hook
  }
}
