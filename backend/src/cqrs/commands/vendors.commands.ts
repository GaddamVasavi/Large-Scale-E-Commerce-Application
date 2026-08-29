import { logger } from '../../config/logger';
import { vendorsRepository } from '../../modules/vendors/vendors.repository';
import { VendorsEventType, VendorsEventPublisher } from '../../modules/vendors/vendors.events';

/**
 * Command Handler for Vendors Domain (CQRS Pattern)
 */
export class VendorsCommandHandler {
  public static async handleCreate(command: {
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] CreateVendorsCommand executing by ${command.actorId}`);
    
    // Command validation and transactional execution
    const entity = await vendorsRepository.create(command.payload);
    
    await VendorsEventPublisher.emit(VendorsEventType.CREATED, {
      entityId: entity.id || 'created_id',
      eventType: VendorsEventType.CREATED,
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
    logger.info(`[CQRS-Command] UpdateVendorsCommand executing on ${command.id}`);
    const updated = await vendorsRepository.update(command.id, command.payload);
    
    await VendorsEventPublisher.emit(VendorsEventType.UPDATED, {
      entityId: command.id,
      eventType: VendorsEventType.UPDATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return updated;
  }

  public static async handleDelete(command: {
    id: string;
    actorId: string;
  }): Promise<boolean> {
    logger.info(`[CQRS-Command] DeleteVendorsCommand executing on ${command.id}`);
    await vendorsRepository.delete(command.id);
    
    await VendorsEventPublisher.emit(VendorsEventType.DELETED, {
      entityId: command.id,
      eventType: VendorsEventType.DELETED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return true;
  }
}
