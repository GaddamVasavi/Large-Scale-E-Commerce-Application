import { logger } from '../../config/logger';
import { usersRepository } from '../../modules/users/users.repository';
import { UsersEventType, UsersEventPublisher } from '../../modules/users/users.events';

/**
 * Command Handler for Users Domain (CQRS Pattern)
 */
export class UsersCommandHandler {
  public static async handleCreate(command: {
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] CreateUsersCommand executing by ${command.actorId}`);
    
    // Command validation and transactional execution
    const entity = await usersRepository.create(command.payload);
    
    await UsersEventPublisher.emit(UsersEventType.CREATED, {
      entityId: entity.id || 'created_id',
      eventType: UsersEventType.CREATED,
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
    logger.info(`[CQRS-Command] UpdateUsersCommand executing on ${command.id}`);
    const updated = await usersRepository.update(command.id, command.payload);
    
    await UsersEventPublisher.emit(UsersEventType.UPDATED, {
      entityId: command.id,
      eventType: UsersEventType.UPDATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return updated;
  }

  public static async handleDelete(command: {
    id: string;
    actorId: string;
  }): Promise<boolean> {
    logger.info(`[CQRS-Command] DeleteUsersCommand executing on ${command.id}`);
    await usersRepository.delete(command.id);
    
    await UsersEventPublisher.emit(UsersEventType.DELETED, {
      entityId: command.id,
      eventType: UsersEventType.DELETED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return true;
  }
}
