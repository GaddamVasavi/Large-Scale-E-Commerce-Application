import { RootState } from '../store';

/**
 * Memoized Redux Selectors for Inventory State
 */
export const selectInventoryState = (state: RootState) => (state as any).inventory || {};

export const selectInventoryItems = (state: RootState) => selectInventoryState(state).items || [];

export const selectInventorySelectedItem = (state: RootState) => selectInventoryState(state).selectedItem || null;

export const selectInventoryIsLoading = (state: RootState) => !!selectInventoryState(state).isLoading;

export const selectInventoryError = (state: RootState) => selectInventoryState(state).error || null;

export const selectInventoryPagination = (state: RootState) => selectInventoryState(state).pagination || {
  page: 1,
  limit: 20,
  totalCount: 0,
  totalPages: 1,
};

export const selectInventoryFilters = (state: RootState) => selectInventoryState(state).filters || {};

export const selectInventoryActiveCount = (state: RootState) => {
  const items = selectInventoryItems(state);
  return items.filter((item: any) => item.isActive !== false).length;
};
