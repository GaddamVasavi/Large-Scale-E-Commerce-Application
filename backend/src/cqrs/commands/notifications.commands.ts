import { logger } from '../../config/logger';
import { notificationsRepository } from '../../modules/notifications/notifications.repository';
import { NotificationsEventType, NotificationsEventPublisher } from '../../modules/notifications/notifications.events';

/**
 * Command Handler for Notifications Domain (CQRS Pattern)
 */
export class NotificationsCommandHandler {
  public static async handleCreate(command: {
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] CreateNotificationsCommand executing by ${command.actorId}`);
    
    // Command validation and transactional execution
    const entity = await notificationsRepository.create(command.payload);
    
    await NotificationsEventPublisher.emit(NotificationsEventType.CREATED, {
      entityId: entity.id || 'created_id',
      eventType: NotificationsEventType.CREATED,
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
    logger.info(`[CQRS-Command] UpdateNotificationsCommand executing on ${command.id}`);
    const updated = await notificationsRepository.update(command.id, command.payload);
    
    await NotificationsEventPublisher.emit(NotificationsEventType.UPDATED, {
      entityId: command.id,
      eventType: NotificationsEventType.UPDATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return updated;
  }

  public static async handleDelete(command: {
    id: string;
    actorId: string;
  }): Promise<boolean> {
    logger.info(`[CQRS-Command] DeleteNotificationsCommand executing on ${command.id}`);
    await notificationsRepository.delete(command.id);
    
    await NotificationsEventPublisher.emit(NotificationsEventType.DELETED, {
      entityId: command.id,
      eventType: NotificationsEventType.DELETED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return true;
  }
}
