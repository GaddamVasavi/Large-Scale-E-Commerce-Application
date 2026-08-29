import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';

export enum NotificationEventType {
  CREATED = 'notifications:created',
  UPDATED = 'notifications:updated',
  DELETED = 'notifications:deleted',
  STATUS_CHANGED = 'notifications:status_changed',
  PROCESSED = 'notifications:processed',
}

export interface INotificationEventPayload {
  entityId: string;
  eventType: NotificationEventType;
  timestamp: string;
  actorId?: string;
  metadata?: Record<string, any>;
}

export class NotificationEventPublisher {
  public static async emit(eventType: NotificationEventType, payload: INotificationEventPayload): Promise<void> {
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

export class NotificationEventListener {
  public static async handle(event: INotificationEventPayload): Promise<void> {
    logger.info(`Received domain event [${event.eventType}] on Notification listener`, event);
    // Custom domain processing hook
  }
}
