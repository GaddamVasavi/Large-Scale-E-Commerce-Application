import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';

export enum AnalyticsEventType {
  CREATED = 'analytics:created',
  UPDATED = 'analytics:updated',
  DELETED = 'analytics:deleted',
  STATUS_CHANGED = 'analytics:status_changed',
  PROCESSED = 'analytics:processed',
}

export interface IAnalyticsEventPayload {
  entityId: string;
  eventType: AnalyticsEventType;
  timestamp: string;
  actorId?: string;
  metadata?: Record<string, any>;
}

export class AnalyticsEventPublisher {
  public static async emit(eventType: AnalyticsEventType, payload: IAnalyticsEventPayload): Promise<void> {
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

export class AnalyticsEventListener {
  public static async handle(event: IAnalyticsEventPayload): Promise<void> {
    logger.info(`Received domain event [${event.eventType}] on Analytics listener`, event);
    // Custom domain processing hook
  }
}
