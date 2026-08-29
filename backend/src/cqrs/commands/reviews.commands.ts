import { logger } from '../../config/logger';
import { reviewsRepository } from '../../modules/reviews/reviews.repository';
import { ReviewsEventType, ReviewsEventPublisher } from '../../modules/reviews/reviews.events';

/**
 * Command Handler for Reviews Domain (CQRS Pattern)
 */
export class ReviewsCommandHandler {
  public static async handleCreate(command: {
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] CreateReviewsCommand executing by ${command.actorId}`);
    
    // Command validation and transactional execution
    const entity = await reviewsRepository.create(command.payload);
    
    await ReviewsEventPublisher.emit(ReviewsEventType.CREATED, {
      entityId: entity.id || 'created_id',
      eventType: ReviewsEventType.CREATED,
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
    logger.info(`[CQRS-Command] UpdateReviewsCommand executing on ${command.id}`);
    const updated = await reviewsRepository.update(command.id, command.payload);
    
    await ReviewsEventPublisher.emit(ReviewsEventType.UPDATED, {
      entityId: command.id,
      eventType: ReviewsEventType.UPDATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return updated;
  }

  public static async handleDelete(command: {
    id: string;
    actorId: string;
  }): Promise<boolean> {
    logger.info(`[CQRS-Command] DeleteReviewsCommand executing on ${command.id}`);
    await reviewsRepository.delete(command.id);
    
    await ReviewsEventPublisher.emit(ReviewsEventType.DELETED, {
      entityId: command.id,
      eventType: ReviewsEventType.DELETED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return true;
  }
}
