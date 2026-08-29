import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';

export enum SupportTicketEventType {
  CREATED = 'support:created',
  UPDATED = 'support:updated',
  DELETED = 'support:deleted',
  STATUS_CHANGED = 'support:status_changed',
  PROCESSED = 'support:processed',
}

export interface ISupportTicketEventPayload {
  entityId: string;
  eventType: SupportTicketEventType;
  timestamp: string;
  actorId?: string;
  metadata?: Record<string, any>;
}

export class SupportTicketEventPublisher {
  public static async emit(eventType: SupportTicketEventType, payload: ISupportTicketEventPayload): Promise<void> {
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

export class SupportTicketEventListener {
  public static async handle(event: ISupportTicketEventPayload): Promise<void> {
    logger.info(`Received domain event [${event.eventType}] on SupportTicket listener`, event);
    // Custom domain processing hook
  }
}
