import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';

export enum AuthEventType {
  CREATED = 'auth:created',
  UPDATED = 'auth:updated',
  DELETED = 'auth:deleted',
  STATUS_CHANGED = 'auth:status_changed',
  PROCESSED = 'auth:processed',
}

export interface IAuthEventPayload {
  entityId: string;
  eventType: AuthEventType;
  timestamp: string;
  actorId?: string;
  metadata?: Record<string, any>;
}

export class AuthEventPublisher {
  public static async emit(eventType: AuthEventType, payload: IAuthEventPayload): Promise<void> {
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

export class AuthEventListener {
  public static async handle(event: IAuthEventPayload): Promise<void> {
    logger.info(`Received domain event [${event.eventType}] on Auth listener`, event);
    // Custom domain processing hook
  }
}
