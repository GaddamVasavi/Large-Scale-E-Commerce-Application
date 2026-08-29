import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';

export enum ReviewEventType {
  CREATED = 'reviews:created',
  UPDATED = 'reviews:updated',
  DELETED = 'reviews:deleted',
  STATUS_CHANGED = 'reviews:status_changed',
  PROCESSED = 'reviews:processed',
}

export interface IReviewEventPayload {
  entityId: string;
  eventType: ReviewEventType;
  timestamp: string;
  actorId?: string;
  metadata?: Record<string, any>;
}

export class ReviewEventPublisher {
  public static async emit(eventType: ReviewEventType, payload: IReviewEventPayload): Promise<void> {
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

export class ReviewEventListener {
  public static async handle(event: IReviewEventPayload): Promise<void> {
    logger.info(`Received domain event [${event.eventType}] on Review listener`, event);
    // Custom domain processing hook
  }
}
