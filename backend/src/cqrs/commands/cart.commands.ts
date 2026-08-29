import { logger } from '../../config/logger';
import { cartRepository } from '../../modules/cart/cart.repository';
import { CartEventType, CartEventPublisher } from '../../modules/cart/cart.events';

/**
 * Command Handler for Cart Domain (CQRS Pattern)
 */
export class CartCommandHandler {
  public static async handleCreate(command: {
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] CreateCartCommand executing by ${command.actorId}`);
    
    // Command validation and transactional execution
    const entity = await cartRepository.create(command.payload);
    
    await CartEventPublisher.emit(CartEventType.CREATED, {
      entityId: entity.id || 'created_id',
      eventType: CartEventType.CREATED,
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
    logger.info(`[CQRS-Command] UpdateCartCommand executing on ${command.id}`);
    const updated = await cartRepository.update(command.id, command.payload);
    
    await CartEventPublisher.emit(CartEventType.UPDATED, {
      entityId: command.id,
      eventType: CartEventType.UPDATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return updated;
  }

  public static async handleDelete(command: {
    id: string;
    actorId: string;
  }): Promise<boolean> {
    logger.info(`[CQRS-Command] DeleteCartCommand executing on ${command.id}`);
    await cartRepository.delete(command.id);
    
    await CartEventPublisher.emit(CartEventType.DELETED, {
      entityId: command.id,
      eventType: CartEventType.DELETED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return true;
  }
}
