import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';

export enum SearchEventType {
  CREATED = 'search:created',
  UPDATED = 'search:updated',
  DELETED = 'search:deleted',
  STATUS_CHANGED = 'search:status_changed',
  PROCESSED = 'search:processed',
}

export interface ISearchEventPayload {
  entityId: string;
  eventType: SearchEventType;
  timestamp: string;
  actorId?: string;
  metadata?: Record<string, any>;
}

export class SearchEventPublisher {
  public static async emit(eventType: SearchEventType, payload: ISearchEventPayload): Promise<void> {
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

export class SearchEventListener {
  public static async handle(event: ISearchEventPayload): Promise<void> {
    logger.info(`Received domain event [${event.eventType}] on Search listener`, event);
    // Custom domain processing hook
  }
}
