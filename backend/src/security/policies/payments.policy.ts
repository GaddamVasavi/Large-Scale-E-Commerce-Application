import { Role } from '@prisma/client';

export interface UserContext {
  id: string;
  role: Role;
  permissions?: string[];
  tenantId?: string;
}

/**
 * Attribute-Based Access Control (ABAC) Policy for Payments
 */
export class PaymentsPolicy {
  public static canRead(user: UserContext, entity?: any): boolean {
    if (user.role === 'SUPER_ADMIN' || user.role === 'ADMIN') return true;
    if (user.role === 'SELLER') return true;
    if (user.role === 'CUSTOMER') return entity ? entity.isActive !== false : true;
    return false;
  }

  public static canCreate(user: UserContext): boolean {
    if (user.role === 'SUPER_ADMIN' || user.role === 'ADMIN') return true;
    if (['products', 'inventory', 'promotions'].includes('payments') && user.role === 'SELLER') return true;
    if (['orders', 'reviews', 'support', 'returns'].includes('payments') && user.role === 'CUSTOMER') return true;
    return false;
  }

  public static canUpdate(user: UserContext, entity?: any): boolean {
    if (user.role === 'SUPER_ADMIN' || user.role === 'ADMIN') return true;
    if (user.role === 'SELLER' && entity?.sellerId === user.id) return true;
    if (user.role === 'CUSTOMER' && entity?.userId === user.id) return true;
    return false;
  }

  public static canDelete(user: UserContext, entity?: any): boolean {
    if (user.role === 'SUPER_ADMIN') return true;
    if (user.role === 'ADMIN') return true;
    if (user.role === 'SELLER' && entity?.sellerId === user.id) return true;
    return false;
  }
}
