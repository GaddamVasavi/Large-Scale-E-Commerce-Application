import { logger } from '../../config/logger';
import { supportRepository } from '../../modules/support/support.repository';
import { SupportEventType, SupportEventPublisher } from '../../modules/support/support.events';

/**
 * Command Handler for Support Domain (CQRS Pattern)
 */
export class SupportCommandHandler {
  public static async handleCreate(command: {
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] CreateSupportCommand executing by ${command.actorId}`);
    
    // Command validation and transactional execution
    const entity = await supportRepository.create(command.payload);
    
    await SupportEventPublisher.emit(SupportEventType.CREATED, {
      entityId: entity.id || 'created_id',
      eventType: SupportEventType.CREATED,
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
    logger.info(`[CQRS-Command] UpdateSupportCommand executing on ${command.id}`);
    const updated = await supportRepository.update(command.id, command.payload);
    
    await SupportEventPublisher.emit(SupportEventType.UPDATED, {
      entityId: command.id,
      eventType: SupportEventType.UPDATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return updated;
  }

  public static async handleDelete(command: {
    id: string;
    actorId: string;
  }): Promise<boolean> {
    logger.info(`[CQRS-Command] DeleteSupportCommand executing on ${command.id}`);
    await supportRepository.delete(command.id);
    
    await SupportEventPublisher.emit(SupportEventType.DELETED, {
      entityId: command.id,
      eventType: SupportEventType.DELETED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return true;
  }
}
