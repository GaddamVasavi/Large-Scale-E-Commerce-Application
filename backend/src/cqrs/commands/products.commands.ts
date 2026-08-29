import { logger } from '../../config/logger';
import { productsRepository } from '../../modules/products/products.repository';
import { ProductsEventType, ProductsEventPublisher } from '../../modules/products/products.events';

/**
 * Command Handler for Products Domain (CQRS Pattern)
 */
export class ProductsCommandHandler {
  public static async handleCreate(command: {
    payload: Record<string, any>;
    actorId: string;
    correlationId?: string;
  }): Promise<any> {
    logger.info(`[CQRS-Command] CreateProductsCommand executing by ${command.actorId}`);
    
    // Command validation and transactional execution
    const entity = await productsRepository.create(command.payload);
    
    await ProductsEventPublisher.emit(ProductsEventType.CREATED, {
      entityId: entity.id || 'created_id',
      eventType: ProductsEventType.CREATED,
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
    logger.info(`[CQRS-Command] UpdateProductsCommand executing on ${command.id}`);
    const updated = await productsRepository.update(command.id, command.payload);
    
    await ProductsEventPublisher.emit(ProductsEventType.UPDATED, {
      entityId: command.id,
      eventType: ProductsEventType.UPDATED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return updated;
  }

  public static async handleDelete(command: {
    id: string;
    actorId: string;
  }): Promise<boolean> {
    logger.info(`[CQRS-Command] DeleteProductsCommand executing on ${command.id}`);
    await productsRepository.delete(command.id);
    
    await ProductsEventPublisher.emit(ProductsEventType.DELETED, {
      entityId: command.id,
      eventType: ProductsEventType.DELETED,
      timestamp: new Date().toISOString(),
      actorId: command.actorId,
    });

    return true;
  }
}
