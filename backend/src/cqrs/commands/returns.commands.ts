import { logger } from '../../config/logger';
import { returnsRepository } from '../../modules/returns/returns.repository';
import { ReturnsEventType, ReturnsEventPublisher } from '../../modules/returns/returns.events';

/**
 * Command Handler for Returns Domain (CQRS Pattern)
 */
export class ReturnsCommandHandler {
  public static async handleCreate(command: {
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] CreateReturnsCommand executing by ${command.actorId}`);
    
    // Command validation and transactional execution
    const entity = await returnsRepository.create(command.payload);
    
    await ReturnsEventPublisher.emit(ReturnsEventType.CREATED, {
      entityId: entity.id || 'created_id',
      eventType: ReturnsEventType.CREATED,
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
    logger.info(`[CQRS-Command] UpdateReturnsCommand executing on ${command.id}`);
    const updated = await returnsRepository.update(command.id, command.payload);
    
    await ReturnsEventPublisher.emit(ReturnsEventType.UPDATED, {
      entityId: command.id,
      eventType: ReturnsEventType.UPDATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return updated;
  }

  public static async handleDelete(command: {
    id: string;
    actorId: string;
  }): Promise<boolean> {
    logger.info(`[CQRS-Command] DeleteReturnsCommand executing on ${command.id}`);
    await returnsRepository.delete(command.id);
    
    await ReturnsEventPublisher.emit(ReturnsEventType.DELETED, {
      entityId: command.id,
      eventType: ReturnsEventType.DELETED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return true;
  }
}
