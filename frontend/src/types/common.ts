export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  error?: ApiError;
}

export interface ApiError {
  code: string;
  details: any;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface PaginatedResponse<T> {
  success: boolean;
  message: string;
  data: T;
  pagination: PaginationMeta;
  error?: ApiError;
}

export type SortOrder = 'asc' | 'desc';

export interface SelectOption {
  value: string;
  label: string;
}
