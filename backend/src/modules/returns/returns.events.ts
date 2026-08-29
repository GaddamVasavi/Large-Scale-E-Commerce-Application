import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';

export enum ReturnEventType {
  CREATED = 'returns:created',
  UPDATED = 'returns:updated',
  DELETED = 'returns:deleted',
  STATUS_CHANGED = 'returns:status_changed',
  PROCESSED = 'returns:processed',
}

export interface IReturnEventPayload {
  entityId: string;
  eventType: ReturnEventType;
  timestamp: string;
  actorId?: string;
  metadata?: Record<string, any>;
}

export class ReturnEventPublisher {
  public static async emit(eventType: ReturnEventType, payload: IReturnEventPayload): Promise<void> {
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

export class ReturnEventListener {
  public static async handle(event: IReturnEventPayload): Promise<void> {
    logger.info(`Received domain event [${event.eventType}] on Return listener`, event);
    // Custom domain processing hook
  }
}
