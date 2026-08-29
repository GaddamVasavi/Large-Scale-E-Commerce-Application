import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';

export enum VendorEventType {
  CREATED = 'vendors:created',
  UPDATED = 'vendors:updated',
  DELETED = 'vendors:deleted',
  STATUS_CHANGED = 'vendors:status_changed',
  PROCESSED = 'vendors:processed',
}

export interface IVendorEventPayload {
  entityId: string;
  eventType: VendorEventType;
  timestamp: string;
  actorId?: string;
  metadata?: Record<string, any>;
}

export class VendorEventPublisher {
  public static async emit(eventType: VendorEventType, payload: IVendorEventPayload): Promise<void> {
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

export class VendorEventListener {
  public static async handle(event: IVendorEventPayload): Promise<void> {
    logger.info(`Received domain event [${event.eventType}] on Vendor listener`, event);
    // Custom domain processing hook
  }
}
