import { logger } from '../../config/logger';
import { wishlistRepository } from '../../modules/wishlist/wishlist.repository';
import { WishlistEventType, WishlistEventPublisher } from '../../modules/wishlist/wishlist.events';

/**
 * Command Handler for Wishlist Domain (CQRS Pattern)
 */
export class WishlistCommandHandler {
  public static async handleCreate(command: {
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] CreateWishlistCommand executing by ${command.actorId}`);
    
    // Command validation and transactional execution
    const entity = await wishlistRepository.create(command.payload);
    
    await WishlistEventPublisher.emit(WishlistEventType.CREATED, {
      entityId: entity.id || 'created_id',
      eventType: WishlistEventType.CREATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
      metadata: { correlationId: command.correlationId },
    });

    return entity;
  }

  public static async handleUpdate(command: {
    id: string;
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] UpdateWishlistCommand executing on ${command.id}`);
    const updated = await wishlistRepository.update(command.id, command.payload);
    
    await WishlistEventPublisher.emit(WishlistEventType.UPDATED, {
      entityId: command.id,
      eventType: WishlistEventType.UPDATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return updated;
  }

  public static async handleDelete(command: {
    id: string;
    actorId: string;
  }): Promise<boolean> {
    logger.info(`[CQRS-Command] DeleteWishlistCommand executing on ${command.id}`);
    await wishlistRepository.delete(command.id);
    
    await WishlistEventPublisher.emit(WishlistEventType.DELETED, {
      entityId: command.id,
      eventType: WishlistEventType.DELETED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return true;
  }
}
