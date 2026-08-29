import { logger } from '../../config/logger';
import { searchRepository } from '../../modules/search/search.repository';
import { SearchEventType, SearchEventPublisher } from '../../modules/search/search.events';

/**
 * Command Handler for Search Domain (CQRS Pattern)
 */
export class SearchCommandHandler {
  public static async handleCreate(command: {
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] CreateSearchCommand executing by ${command.actorId}`);
    
    // Command validation and transactional execution
    const entity = await searchRepository.create(command.payload);
    
    await SearchEventPublisher.emit(SearchEventType.CREATED, {
      entityId: entity.id || 'created_id',
      eventType: SearchEventType.CREATED,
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
    logger.info(`[CQRS-Command] UpdateSearchCommand executing on ${command.id}`);
    const updated = await searchRepository.update(command.id, command.payload);
    
    await SearchEventPublisher.emit(SearchEventType.UPDATED, {
      entityId: command.id,
      eventType: SearchEventType.UPDATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return updated;
  }

  public static async handleDelete(command: {
    id: string;
    actorId: string;
  }): Promise<boolean> {
    logger.info(`[CQRS-Command] DeleteSearchCommand executing on ${command.id}`);
    await searchRepository.delete(command.id);
    
    await SearchEventPublisher.emit(SearchEventType.DELETED, {
      entityId: command.id,
      eventType: SearchEventType.DELETED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return true;
  }
}
