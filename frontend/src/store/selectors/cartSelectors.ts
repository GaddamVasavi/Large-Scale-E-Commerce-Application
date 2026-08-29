import { RootState } from '../store';

/**
 * Memoized Redux Selectors for Cart State
 */
export const selectCartState = (state: RootState) => (state as any).cart || {};

export const selectCartItems = (state: RootState) => selectCartState(state).items || [];

export const selectCartSelectedItem = (state: RootState) => selectCartState(state).selectedItem || null;

export const selectCartIsLoading = (state: RootState) => !!selectCartState(state).isLoading;

export const selectCartError = (state: RootState) => selectCartState(state).error || null;

export const selectCartPagination = (state: RootState) => selectCartState(state).pagination || {
  page: 1,
  limit: 20,
  totalCount: 0,
  totalPages: 1,
};

export const selectCartFilters = (state: RootState) => selectCartState(state).filters || {};

export const selectCartActiveCount = (state: RootState) => {
  const items = selectCartItems(state);
  return items.filter((item: any) => item.isActive !== false).length;
};
