import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';

export enum AuditEventType {
  CREATED = 'audit:created',
  UPDATED = 'audit:updated',
  DELETED = 'audit:deleted',
  STATUS_CHANGED = 'audit:status_changed',
  PROCESSED = 'audit:processed',
}

export interface IAuditEventPayload {
  entityId: string;
  eventType: AuditEventType;
  timestamp: string;
  actorId?: string;
  metadata?: Record<string, any>;
}

export class AuditEventPublisher {
  public static async emit(eventType: AuditEventType, payload: IAuditEventPayload): Promise<void> {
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

export class AuditEventListener {
  public static async handle(event: IAuditEventPayload): Promise<void> {
    logger.info(`Received domain event [${event.eventType}] on Audit listener`, event);
    // Custom domain processing hook
  }
}
