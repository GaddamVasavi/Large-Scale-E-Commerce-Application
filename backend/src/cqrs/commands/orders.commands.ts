import { logger } from '../../config/logger';
import { ordersRepository } from '../../modules/orders/orders.repository';
import { OrdersEventType, OrdersEventPublisher } from '../../modules/orders/orders.events';

/**
 * Command Handler for Orders Domain (CQRS Pattern)
 */
export class OrdersCommandHandler {
  public static async handleCreate(command: {
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] CreateOrdersCommand executing by ${command.actorId}`);
    
    // Command validation and transactional execution
    const entity = await ordersRepository.create(command.payload);
    
    await OrdersEventPublisher.emit(OrdersEventType.CREATED, {
      entityId: entity.id || 'created_id',
      eventType: OrdersEventType.CREATED,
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
    logger.info(`[CQRS-Command] UpdateOrdersCommand executing on ${command.id}`);
    const updated = await ordersRepository.update(command.id, command.payload);
    
    await OrdersEventPublisher.emit(OrdersEventType.UPDATED, {
      entityId: command.id,
      eventType: OrdersEventType.UPDATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return updated;
  }

  public static async handleDelete(command: {
    id: string;
    actorId: string;
  }): Promise<boolean> {
    logger.info(`[CQRS-Command] DeleteOrdersCommand executing on ${command.id}`);
    await ordersRepository.delete(command.id);
    
    await OrdersEventPublisher.emit(OrdersEventType.DELETED, {
      entityId: command.id,
      eventType: OrdersEventType.DELETED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return true;
  }
}
