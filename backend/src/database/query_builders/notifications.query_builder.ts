import { Prisma } from '@prisma/client';

/**
 * Advanced Type-Safe Query Builder for Notifications Domain
 */
export class NotificationsQueryBuilder {
  private whereClause: Record<string, any> = {};
  private orderByClause: Record<string, 'asc' | 'desc'> = {};
  private selectClause?: Record<string, boolean>;
  private includeClause?: Record<string, boolean>;
  private paginationLimit: number = 20;
  private paginationOffset: number = 0;

  /**
   * Add text search condition with case-insensitive matching
   */
  public search(query?: string, fields: string[] = ['name', 'title', 'code']): this {
    if (!query || query.trim() === '') return this;
    const trimmed = query.trim();
    
    this.whereClause.OR = fields.map(field => ({
      [field]: { contains: trimmed, mode: 'insensitive' }
    }));
    return this;
  }

  /**
   * Filter by status or enumeration list
   */
  public filterByStatus(status?: string | string[]): this {
    if (!status) return this;
    if (Array.isArray(status) && status.length > 0) {
      this.whereClause.status = { in: status };
    } else if (typeof status === 'string') {
      this.whereClause.status = status;
    }
    return this;
  }

  /**
   * Filter by date range (e.g., createdAt, updatedAt)
   */
  public dateRange(field: string = 'createdAt', start?: Date | string, end?: Date | string): this {
    if (!start && !end) return this;
    const range: Record<string, any> = {};
    if (start) range.gte = new Date(start);
    if (end) range.lte = new Date(end);
    this.whereClause[field] = range;
    return this;
  }

  /**
   * Filter by numeric range (e.g. price, amount, stock)
   */
  public numericRange(field: string, min?: number, max?: number): this {
    if (min === undefined && max === undefined) return this;
    const range: Record<string, any> = {};
    if (min !== undefined) range.gte = min;
    if (max !== undefined) range.lte = max;
    this.whereClause[field] = range;
    return this;
  }

  /**
   * Filter by active status
   */
  public onlyActive(isActive: boolean = true): this {
    this.whereClause.isActive = isActive;
    return this;
  }

  /**
   * Filter by relational foreign key
   */
  public byRelation(relationField: string, relationId?: string): this {
    if (relationId) {
      this.whereClause[relationField] = relationId;
    }
    return this;
  }

  /**
   * Set sorting criteria
   */
  public sort(sortBy: string = 'createdAt', sortOrder: 'asc' | 'desc' = 'desc'): this {
    this.orderByClause = { [sortBy]: sortOrder };
    return this;
  }

  /**
   * Set pagination bounds
   */
  public paginate(page: number = 1, limit: number = 20): this {
    this.paginationLimit = Math.min(100, Math.max(1, limit));
    this.paginationOffset = (Math.max(1, page) - 1) * this.paginationLimit;
    return this;
  }

  /**
   * Build Prisma query payload
   */
  public build() {
    return {
      where: this.whereClause,
      orderBy: this.orderByClause,
      take: this.paginationLimit,
      skip: this.paginationOffset,
      select: this.selectClause,
      include: this.includeClause,
    };
  }
}
