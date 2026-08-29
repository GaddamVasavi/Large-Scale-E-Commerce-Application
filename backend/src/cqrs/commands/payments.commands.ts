import { logger } from '../../config/logger';
import { paymentsRepository } from '../../modules/payments/payments.repository';
import { PaymentsEventType, PaymentsEventPublisher } from '../../modules/payments/payments.events';

/**
 * Command Handler for Payments Domain (CQRS Pattern)
 */
export class PaymentsCommandHandler {
  public static async handleCreate(command: {
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] CreatePaymentsCommand executing by ${command.actorId}`);
    
    // Command validation and transactional execution
    const entity = await paymentsRepository.create(command.payload);
    
    await PaymentsEventPublisher.emit(PaymentsEventType.CREATED, {
      entityId: entity.id || 'created_id',
      eventType: PaymentsEventType.CREATED,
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
    logger.info(`[CQRS-Command] UpdatePaymentsCommand executing on ${command.id}`);
    const updated = await paymentsRepository.update(command.id, command.payload);
    
    await PaymentsEventPublisher.emit(PaymentsEventType.UPDATED, {
      entityId: command.id,
      eventType: PaymentsEventType.UPDATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return updated;
  }

  public static async handleDelete(command: {
    id: string;
    actorId: string;
  }): Promise<boolean> {
    logger.info(`[CQRS-Command] DeletePaymentsCommand executing on ${command.id}`);
    await paymentsRepository.delete(command.id);
    
    await PaymentsEventPublisher.emit(PaymentsEventType.DELETED, {
      entityId: command.id,
      eventType: PaymentsEventType.DELETED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return true;
  }
}
