import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';

export enum InventoryEventType {
  CREATED = 'inventory:created',
  UPDATED = 'inventory:updated',
  DELETED = 'inventory:deleted',
  STATUS_CHANGED = 'inventory:status_changed',
  PROCESSED = 'inventory:processed',
}

export interface IInventoryEventPayload {
  entityId: string;
  eventType: InventoryEventType;
  timestamp: string;
  actorId?: string;
  metadata?: Record<string, any>;
}

export class InventoryEventPublisher {
  public static async emit(eventType: InventoryEventType, payload: IInventoryEventPayload): Promise<void> {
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

export class InventoryEventListener {
  public static async handle(event: IInventoryEventPayload): Promise<void> {
    logger.info(`Received domain event [${event.eventType}] on Inventory listener`, event);
    // Custom domain processing hook
  }
}
