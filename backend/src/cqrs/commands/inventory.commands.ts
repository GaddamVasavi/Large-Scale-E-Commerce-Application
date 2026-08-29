import { logger } from '../../config/logger';
import { inventoryRepository } from '../../modules/inventory/inventory.repository';
import { InventoryEventType, InventoryEventPublisher } from '../../modules/inventory/inventory.events';

/**
 * Command Handler for Inventory Domain (CQRS Pattern)
 */
export class InventoryCommandHandler {
  public static async handleCreate(command: {
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] CreateInventoryCommand executing by ${command.actorId}`);
    
    // Command validation and transactional execution
    const entity = await inventoryRepository.create(command.payload);
    
    await InventoryEventPublisher.emit(InventoryEventType.CREATED, {
      entityId: entity.id || 'created_id',
      eventType: InventoryEventType.CREATED,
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
    logger.info(`[CQRS-Command] UpdateInventoryCommand executing on ${command.id}`);
    const updated = await inventoryRepository.update(command.id, command.payload);
    
    await InventoryEventPublisher.emit(InventoryEventType.UPDATED, {
      entityId: command.id,
      eventType: InventoryEventType.UPDATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return updated;
  }

  public static async handleDelete(command: {
    id: string;
    actorId: string;
  }): Promise<boolean> {
    logger.info(`[CQRS-Command] DeleteInventoryCommand executing on ${command.id}`);
    await inventoryRepository.delete(command.id);
    
    await InventoryEventPublisher.emit(InventoryEventType.DELETED, {
      entityId: command.id,
      eventType: InventoryEventType.DELETED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return true;
  }
}
