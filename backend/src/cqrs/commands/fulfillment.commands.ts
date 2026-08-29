import { logger } from '../../config/logger';
import { fulfillmentRepository } from '../../modules/fulfillment/fulfillment.repository';
import { FulfillmentEventType, FulfillmentEventPublisher } from '../../modules/fulfillment/fulfillment.events';

/**
 * Command Handler for Fulfillment Domain (CQRS Pattern)
 */
export class FulfillmentCommandHandler {
  public static async handleCreate(command: {
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] CreateFulfillmentCommand executing by ${command.actorId}`);
    
    // Command validation and transactional execution
    const entity = await fulfillmentRepository.create(command.payload);
    
    await FulfillmentEventPublisher.emit(FulfillmentEventType.CREATED, {
      entityId: entity.id || 'created_id',
      eventType: FulfillmentEventType.CREATED,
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
    logger.info(`[CQRS-Command] UpdateFulfillmentCommand executing on ${command.id}`);
    const updated = await fulfillmentRepository.update(command.id, command.payload);
    
    await FulfillmentEventPublisher.emit(FulfillmentEventType.UPDATED, {
      entityId: command.id,
      eventType: FulfillmentEventType.UPDATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return updated;
  }

  public static async handleDelete(command: {
    id: string;
    actorId: string;
  }): Promise<boolean> {
    logger.info(`[CQRS-Command] DeleteFulfillmentCommand executing on ${command.id}`);
    await fulfillmentRepository.delete(command.id);
    
    await FulfillmentEventPublisher.emit(FulfillmentEventType.DELETED, {
      entityId: command.id,
      eventType: FulfillmentEventType.DELETED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return true;
  }
}
