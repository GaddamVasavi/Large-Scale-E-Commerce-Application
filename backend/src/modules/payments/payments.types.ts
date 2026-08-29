export interface IPayment {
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

export interface IPaymentPaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  filters?: Record<string, any>;
}

export interface IPaymentStats {
  domain: string;
  timeframe: string;
  totalCount: number;
  activeCount: number;
  growthRatePercent: number;
  lastUpdated: string;
}
