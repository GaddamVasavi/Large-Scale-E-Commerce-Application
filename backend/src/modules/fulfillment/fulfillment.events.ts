import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';

export enum FulfillmentEventType {
  CREATED = 'fulfillment:created',
  UPDATED = 'fulfillment:updated',
  DELETED = 'fulfillment:deleted',
  STATUS_CHANGED = 'fulfillment:status_changed',
  PROCESSED = 'fulfillment:processed',
}

export interface IFulfillmentEventPayload {
  entityId: string;
  eventType: FulfillmentEventType;
  timestamp: string;
  actorId?: string;
  metadata?: Record<string, any>;
}

export class FulfillmentEventPublisher {
  public static async emit(eventType: FulfillmentEventType, payload: IFulfillmentEventPayload): Promise<void> {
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

export class FulfillmentEventListener {
  public static async handle(event: IFulfillmentEventPayload): Promise<void> {
    logger.info(`Received domain event [${event.eventType}] on Fulfillment listener`, event);
    // Custom domain processing hook
  }
}
