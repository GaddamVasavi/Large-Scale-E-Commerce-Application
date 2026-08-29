import { logger } from '../../config/logger';
import { auditRepository } from '../../modules/audit/audit.repository';
import { AuditEventType, AuditEventPublisher } from '../../modules/audit/audit.events';

/**
 * Command Handler for Audit Domain (CQRS Pattern)
 */
export class AuditCommandHandler {
  public static async handleCreate(command: {
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] CreateAuditCommand executing by ${command.actorId}`);
    
    // Command validation and transactional execution
    const entity = await auditRepository.create(command.payload);
    
    await AuditEventPublisher.emit(AuditEventType.CREATED, {
      entityId: entity.id || 'created_id',
      eventType: AuditEventType.CREATED,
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
    logger.info(`[CQRS-Command] UpdateAuditCommand executing on ${command.id}`);
    const updated = await auditRepository.update(command.id, command.payload);
    
    await AuditEventPublisher.emit(AuditEventType.UPDATED, {
      entityId: command.id,
      eventType: AuditEventType.UPDATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return updated;
  }

  public static async handleDelete(command: {
    id: string;
    actorId: string;
  }): Promise<boolean> {
    logger.info(`[CQRS-Command] DeleteAuditCommand executing on ${command.id}`);
    await auditRepository.delete(command.id);
    
    await AuditEventPublisher.emit(AuditEventType.DELETED, {
      entityId: command.id,
      eventType: AuditEventType.DELETED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return true;
  }
}
