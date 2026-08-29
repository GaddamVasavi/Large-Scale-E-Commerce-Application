import { RootState } from '../store';

/**
 * Memoized Redux Selectors for Orders State
 */
export const selectOrdersState = (state: RootState) => (state as any).orders || {};

export const selectOrdersItems = (state: RootState) => selectOrdersState(state).items || [];

export const selectOrdersSelectedItem = (state: RootState) => selectOrdersState(state).selectedItem || null;

export const selectOrdersIsLoading = (state: RootState) => !!selectOrdersState(state).isLoading;

export const selectOrdersError = (state: RootState) => selectOrdersState(state).error || null;

export const selectOrdersPagination = (state: RootState) => selectOrdersState(state).pagination || {
  page: 1,
  limit: 20,
  totalCount: 0,
  totalPages: 1,
};

export const selectOrdersFilters = (state: RootState) => selectOrdersState(state).filters || {};

export const selectOrdersActiveCount = (state: RootState) => {
  const items = selectOrdersItems(state);
  return items.filter((item: any) => item.isActive !== false).length;
};
