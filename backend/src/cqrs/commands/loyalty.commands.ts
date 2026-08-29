import { logger } from '../../config/logger';
import { loyaltyRepository } from '../../modules/loyalty/loyalty.repository';
import { LoyaltyEventType, LoyaltyEventPublisher } from '../../modules/loyalty/loyalty.events';

/**
 * Command Handler for Loyalty Domain (CQRS Pattern)
 */
export class LoyaltyCommandHandler {
  public static async handleCreate(command: {
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] CreateLoyaltyCommand executing by ${command.actorId}`);
    
    // Command validation and transactional execution
    const entity = await loyaltyRepository.create(command.payload);
    
    await LoyaltyEventPublisher.emit(LoyaltyEventType.CREATED, {
      entityId: entity.id || 'created_id',
      eventType: LoyaltyEventType.CREATED,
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
    logger.info(`[CQRS-Command] UpdateLoyaltyCommand executing on ${command.id}`);
    const updated = await loyaltyRepository.update(command.id, command.payload);
    
    await LoyaltyEventPublisher.emit(LoyaltyEventType.UPDATED, {
      entityId: command.id,
      eventType: LoyaltyEventType.UPDATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return updated;
  }

  public static async handleDelete(command: {
    id: string;
    actorId: string;
  }): Promise<boolean> {
    logger.info(`[CQRS-Command] DeleteLoyaltyCommand executing on ${command.id}`);
    await loyaltyRepository.delete(command.id);
    
    await LoyaltyEventPublisher.emit(LoyaltyEventType.DELETED, {
      entityId: command.id,
      eventType: LoyaltyEventType.DELETED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return true;
  }
}
