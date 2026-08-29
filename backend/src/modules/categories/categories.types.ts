export interface ICategory {
  id: string;
  name?: string;
  code?: string;
  slug?: string;
  description?: string;
  status?: string;
  isActive?: boolean;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface ICategoryPaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  filters?: Record<string, any>;
}

export interface ICategoryStats {
  domain: string;
  timeframe: string;
  totalCount: number;
  activeCount: number;
  growthRatePercent: number;
  lastUpdated: string;
}
