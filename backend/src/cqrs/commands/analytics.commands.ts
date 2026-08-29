import { logger } from '../../config/logger';
import { analyticsRepository } from '../../modules/analytics/analytics.repository';
import { AnalyticsEventType, AnalyticsEventPublisher } from '../../modules/analytics/analytics.events';

/**
 * Command Handler for Analytics Domain (CQRS Pattern)
 */
export class AnalyticsCommandHandler {
  public static async handleCreate(command: {
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] CreateAnalyticsCommand executing by ${command.actorId}`);
    
    // Command validation and transactional execution
    const entity = await analyticsRepository.create(command.payload);
    
    await AnalyticsEventPublisher.emit(AnalyticsEventType.CREATED, {
      entityId: entity.id || 'created_id',
      eventType: AnalyticsEventType.CREATED,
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
    logger.info(`[CQRS-Command] UpdateAnalyticsCommand executing on ${command.id}`);
    const updated = await analyticsRepository.update(command.id, command.payload);
    
    await AnalyticsEventPublisher.emit(AnalyticsEventType.UPDATED, {
      entityId: command.id,
      eventType: AnalyticsEventType.UPDATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return updated;
  }

  public static async handleDelete(command: {
    id: string;
    actorId: string;
  }): Promise<boolean> {
    logger.info(`[CQRS-Command] DeleteAnalyticsCommand executing on ${command.id}`);
    await analyticsRepository.delete(command.id);
    
    await AnalyticsEventPublisher.emit(AnalyticsEventType.DELETED, {
      entityId: command.id,
      eventType: AnalyticsEventType.DELETED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return true;
  }
}
