import { logger } from '../../config/logger';
import { categoriesRepository } from '../../modules/categories/categories.repository';
import { CategoriesEventType, CategoriesEventPublisher } from '../../modules/categories/categories.events';

/**
 * Command Handler for Categories Domain (CQRS Pattern)
 */
export class CategoriesCommandHandler {
  public static async handleCreate(command: {
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] CreateCategoriesCommand executing by ${command.actorId}`);
    
    // Command validation and transactional execution
    const entity = await categoriesRepository.create(command.payload);
    
    await CategoriesEventPublisher.emit(CategoriesEventType.CREATED, {
      entityId: entity.id || 'created_id',
      eventType: CategoriesEventType.CREATED,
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
    logger.info(`[CQRS-Command] UpdateCategoriesCommand executing on ${command.id}`);
    const updated = await categoriesRepository.update(command.id, command.payload);
    
    await CategoriesEventPublisher.emit(CategoriesEventType.UPDATED, {
      entityId: command.id,
      eventType: CategoriesEventType.UPDATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return updated;
  }

  public static async handleDelete(command: {
    id: string;
    actorId: string;
  }): Promise<boolean> {
    logger.info(`[CQRS-Command] DeleteCategoriesCommand executing on ${command.id}`);
    await categoriesRepository.delete(command.id);
    
    await CategoriesEventPublisher.emit(CategoriesEventType.DELETED, {
      entityId: command.id,
      eventType: CategoriesEventType.DELETED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return true;
  }
}
