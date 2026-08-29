import { logger } from '../../config/logger';
import { redisClient } from '../../config/redis';

export enum WishlistEventType {
  CREATED = 'wishlist:created',
  UPDATED = 'wishlist:updated',
  DELETED = 'wishlist:deleted',
  STATUS_CHANGED = 'wishlist:status_changed',
  PROCESSED = 'wishlist:processed',
}

export interface IWishlistEventPayload {
  entityId: string;
  eventType: WishlistEventType;
  timestamp: string;
  actorId?: string;
  metadata?: Record<string, any>;
}

export class WishlistEventPublisher {
  public static async emit(eventType: WishlistEventType, payload: IWishlistEventPayload): Promise<void> {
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

export class WishlistEventListener {
  public static async handle(event: IWishlistEventPayload): Promise<void> {
    logger.info(`Received domain event [${event.eventType}] on Wishlist listener`, event);
    // Custom domain processing hook
  }
}
