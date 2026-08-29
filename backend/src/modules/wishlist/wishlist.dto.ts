/**
 * Data Transfer Objects (DTO) and Type Guards for Wishlist
 */

export interface CreateWishlistDto {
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

export interface UpdateWishlistDto {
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

export interface WishlistResponseDto {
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

export class WishlistDtoValidator {
  public static isCreateDto(obj: any): obj is CreateWishlistDto {
    return typeof obj === 'object' && obj !== null;
  }

  public static isUpdateDto(obj: any): obj is UpdateWishlistDto {
    return typeof obj === 'object' && obj !== null;
  }

  public static transformToResponse(entityData: any): WishlistResponseDto {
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
