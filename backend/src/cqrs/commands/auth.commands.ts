import { logger } from '../../config/logger';
import { authRepository } from '../../modules/auth/auth.repository';
import { AuthEventType, AuthEventPublisher } from '../../modules/auth/auth.events';

/**
 * Command Handler for Auth Domain (CQRS Pattern)
 */
export class AuthCommandHandler {
  public static async handleCreate(command: {
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] CreateAuthCommand executing by ${command.actorId}`);
    
    // Command validation and transactional execution
    const entity = await authRepository.create(command.payload);
    
    await AuthEventPublisher.emit(AuthEventType.CREATED, {
      entityId: entity.id || 'created_id',
      eventType: AuthEventType.CREATED,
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
    logger.info(`[CQRS-Command] UpdateAuthCommand executing on ${command.id}`);
    const updated = await authRepository.update(command.id, command.payload);
    
    await AuthEventPublisher.emit(AuthEventType.UPDATED, {
      entityId: command.id,
      eventType: AuthEventType.UPDATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return updated;
  }

  public static async handleDelete(command: {
    id: string;
    actorId: string;
  }): Promise<boolean> {
    logger.info(`[CQRS-Command] DeleteAuthCommand executing on ${command.id}`);
    await authRepository.delete(command.id);
    
    await AuthEventPublisher.emit(AuthEventType.DELETED, {
      entityId: command.id,
      eventType: AuthEventType.DELETED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return true;
  }
}
