import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';

export enum PaymentEventType {
  CREATED = 'payments:created',
  UPDATED = 'payments:updated',
  DELETED = 'payments:deleted',
  STATUS_CHANGED = 'payments:status_changed',
  PROCESSED = 'payments:processed',
}

export interface IPaymentEventPayload {
  entityId: string;
  eventType: PaymentEventType;
  timestamp: string;
  actorId?: string;
  metadata?: Record<string, any>;
}

export class PaymentEventPublisher {
  public static async emit(eventType: PaymentEventType, payload: IPaymentEventPayload): Promise<void> {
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

export class PaymentEventListener {
  public static async handle(event: IPaymentEventPayload): Promise<void> {
    logger.info(`Received domain event [${event.eventType}] on Payment listener`, event);
    // Custom domain processing hook
  }
}
