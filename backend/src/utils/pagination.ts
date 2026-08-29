import { PaginationParams, SortOrder } from '../types';

export const parsePaginationParams = (query: any): PaginationParams => {
  const page = parseInt(query.page as string, 10) || 1;
  const limit = parseInt(query.limit as string, 10) || 10;
  const sortBy = (query.sortBy as string) || 'createdAt';
  const sortOrder = ((query.sortOrder as string)?.toLowerCase() === 'asc' ? 'asc' : 'desc') as SortOrder;

  return {
    page: page > 0 ? page : 1,
    limit: limit > 0 ? limit : 10,
    sortBy,
    sortOrder,
  };
};

export const buildPaginationMeta = (total: number, page: number, limit: number) => {
  const totalPages = Math.ceil(total / limit);
  return {
    total,
    page,
    limit,
    totalPages,
    hasNext: page < totalPages,
    hasPrev: page > 1,
  };
};

export const buildPrismaQuery = (params: PaginationParams) => {
  return {
    skip: (params.page - 1) * params.limit,
    take: params.limit,
    orderBy: {
      [params.sortBy || 'createdAt']: params.sortOrder,
    },
  };
};
