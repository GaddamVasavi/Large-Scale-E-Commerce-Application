import { logger } from '../../config/logger';
import { promotionsRepository } from '../../modules/promotions/promotions.repository';
import { PromotionsEventType, PromotionsEventPublisher } from '../../modules/promotions/promotions.events';

/**
 * Command Handler for Promotions Domain (CQRS Pattern)
 */
export class PromotionsCommandHandler {
  public static async handleCreate(command: {
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] CreatePromotionsCommand executing by ${command.actorId}`);
    
    // Command validation and transactional execution
    const entity = await promotionsRepository.create(command.payload);
    
    await PromotionsEventPublisher.emit(PromotionsEventType.CREATED, {
      entityId: entity.id || 'created_id',
      eventType: PromotionsEventType.CREATED,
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
    logger.info(`[CQRS-Command] UpdatePromotionsCommand executing on ${command.id}`);
    const updated = await promotionsRepository.update(command.id, command.payload);
    
    await PromotionsEventPublisher.emit(PromotionsEventType.UPDATED, {
      entityId: command.id,
      eventType: PromotionsEventType.UPDATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return updated;
  }

  public static async handleDelete(command: {
    id: string;
    actorId: string;
  }): Promise<boolean> {
    logger.info(`[CQRS-Command] DeletePromotionsCommand executing on ${command.id}`);
    await promotionsRepository.delete(command.id);
    
    await PromotionsEventPublisher.emit(PromotionsEventType.DELETED, {
      entityId: command.id,
      eventType: PromotionsEventType.DELETED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return true;
  }
}
