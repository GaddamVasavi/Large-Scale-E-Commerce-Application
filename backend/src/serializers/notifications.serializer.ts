/**
 * Advanced Response Serializer and Transformer for Notifications Domain
 */

export interface SerializerOptions {
  includeTimestamps?: boolean;
  maskSensitive?: boolean;
  version?: string;
  locale?: string;
}

export class NotificationsSerializer {
  /**
   * Serialize single domain entity
   */
  public static serialize(entity: any, options: SerializerOptions = {}): Record<string, any> {
    if (!entity) return {};

    const result: Record<string, any> = {
      id: entity.id,
      type: 'notifications',
      attributes: {
        name: entity.name || entity.title || null,
        code: entity.code || entity.slug || null,
        slug: entity.slug || null,
        description: entity.description || null,
        status: entity.status || 'ACTIVE',
        isActive: entity.isActive ?? true,
        metadata: entity.metadata || {},
      },
      links: {
        self: `/api/v1/notifications/${entity.id}`,
      },
    };

    if (options.includeTimestamps !== false) {
      result.attributes.createdAt = entity.createdAt;
      result.attributes.updatedAt = entity.updatedAt;
    }

    return result;
  }

  /**
   * Serialize array of entities with pagination metadata
   */
  public static serializeCollection(
    items: any[],
    pagination: any,
    options: SerializerOptions = {}
  ): Record<string, any> {
    return {
      data: items.map(item => this.serialize(item, options)),
      meta: {
        pagination: {
          page: pagination?.page || 1,
          limit: pagination?.limit || 20,
          totalCount: pagination?.totalCount || items.length,
          totalPages: pagination?.totalPages || 1,
        },
        timestamp: new Date().toISOString(),
      },
    };
  }
}
