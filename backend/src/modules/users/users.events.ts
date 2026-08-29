import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';

export enum UserEventType {
  CREATED = 'users:created',
  UPDATED = 'users:updated',
  DELETED = 'users:deleted',
  STATUS_CHANGED = 'users:status_changed',
  PROCESSED = 'users:processed',
}

export interface IUserEventPayload {
  entityId: string;
  eventType: UserEventType;
  timestamp: string;
  actorId?: string;
  metadata?: Record<string, any>;
}

export class UserEventPublisher {
  public static async emit(eventType: UserEventType, payload: IUserEventPayload): Promise<void> {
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

export class UserEventListener {
  public static async handle(event: IUserEventPayload): Promise<void> {
    logger.info(`Received domain event [${event.eventType}] on User listener`, event);
    // Custom domain processing hook
  }
}
