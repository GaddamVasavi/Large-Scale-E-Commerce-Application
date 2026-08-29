import { RootState } from '../store';

/**
 * Memoized Redux Selectors for Search State
 */
export const selectSearchState = (state: RootState) => (state as any).search || {};

export const selectSearchItems = (state: RootState) => selectSearchState(state).items || [];

export const selectSearchSelectedItem = (state: RootState) => selectSearchState(state).selectedItem || null;

export const selectSearchIsLoading = (state: RootState) => !!selectSearchState(state).isLoading;

export const selectSearchError = (state: RootState) => selectSearchState(state).error || null;

export const selectSearchPagination = (state: RootState) => selectSearchState(state).pagination || {
  page: 1,
  limit: 20,
  totalCount: 0,
  totalPages: 1,
};

export const selectSearchFilters = (state: RootState) => selectSearchState(state).filters || {};

export const selectSearchActiveCount = (state: RootState) => {
  const items = selectSearchItems(state);
  return items.filter((item: any) => item.isActive !== false).length;
};
