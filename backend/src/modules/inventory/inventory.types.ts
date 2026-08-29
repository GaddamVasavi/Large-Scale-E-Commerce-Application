export interface IInventory {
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

export interface IInventoryPaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  filters?: Record<string, any>;
}

export interface IInventoryStats {
  domain: string;
  timeframe: string;
  totalCount: number;
  activeCount: number;
  growthRatePercent: number;
  lastUpdated: string;
}
