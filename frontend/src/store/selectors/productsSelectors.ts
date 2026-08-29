import { RootState } from '../store';

/**
 * Memoized Redux Selectors for Products State
 */
export const selectProductsState = (state: RootState) => (state as any).products || {};

export const selectProductsItems = (state: RootState) => selectProductsState(state).items || [];

export const selectProductsSelectedItem = (state: RootState) => selectProductsState(state).selectedItem || null;

export const selectProductsIsLoading = (state: RootState) => !!selectProductsState(state).isLoading;

export const selectProductsError = (state: RootState) => selectProductsState(state).error || null;

export const selectProductsPagination = (state: RootState) => selectProductsState(state).pagination || {
  page: 1,
  limit: 20,
  totalCount: 0,
  totalPages: 1,
};

export const selectProductsFilters = (state: RootState) => selectProductsState(state).filters || {};

export const selectProductsActiveCount = (state: RootState) => {
  const items = selectProductsItems(state);
  return items.filter((item: any) => item.isActive !== false).length;
};
