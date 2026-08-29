/**
 * Data Transfer Objects (DTO) and Type Guards for Notification
 */

export interface CreateNotificationDto {
  name?: string;
  code?: string;
  slug?: string;
  description?: string;
  category?: string;
  status?: string;
  isActive?: boolean;
  priority?: number;
  metadata?: Record<string, any>;
  attributes?: Record<string, any>;
  tags?: string[];
  amount?: number;
  price?: number;
  quantity?: number;
  userId?: string;
  notes?: string;
}

export interface UpdateNotificationDto {
  name?: string;
  code?: string;
  slug?: string;
  description?: string;
  category?: string;
  status?: string;
  isActive?: boolean;
  priority?: number;
  metadata?: Record<string, any>;
  attributes?: Record<string, any>;
  tags?: string[];
  amount?: number;
  price?: number;
  quantity?: number;
  notes?: string;
}

export interface NotificationResponseDto {
  id: string;
  name?: string;
  code?: string;
  slug?: string;
  description?: string;
  status?: string;
  isActive?: boolean;
  metadata?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
  version?: number;
}

export class NotificationDtoValidator {
  public static isCreateDto(obj: any): obj is CreateNotificationDto {
    return typeof obj === 'object' && obj !== null;
  }

  public static isUpdateDto(obj: any): obj is UpdateNotificationDto {
    return typeof obj === 'object' && obj !== null;
  }

  public static transformToResponse(entityData: any): NotificationResponseDto {
    return {
      id: entityData.id,
      name: entityData.name || entityData.title,
      code: entityData.code || entityData.slug,
      slug: entityData.slug,
      description: entityData.description,
      status: entityData.status || 'ACTIVE',
      isActive: entityData.isActive ?? true,
      metadata: entityData.metadata || {},
      createdAt: entityData.createdAt?.toISOString ? entityData.createdAt.toISOString() : String(entityData.createdAt),
      updatedAt: entityData.updatedAt?.toISOString ? entityData.updatedAt.toISOString() : String(entityData.updatedAt),
      version: 1,
    };
  }
}
