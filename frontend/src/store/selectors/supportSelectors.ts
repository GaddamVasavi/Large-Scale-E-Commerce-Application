import { RootState } from '../store';

/**
 * Memoized Redux Selectors for Support State
 */
export const selectSupportState = (state: RootState) => (state as any).support || {};

export const selectSupportItems = (state: RootState) => selectSupportState(state).items || [];

export const selectSupportSelectedItem = (state: RootState) => selectSupportState(state).selectedItem || null;

export const selectSupportIsLoading = (state: RootState) => !!selectSupportState(state).isLoading;

export const selectSupportError = (state: RootState) => selectSupportState(state).error || null;

export const selectSupportPagination = (state: RootState) => selectSupportState(state).pagination || {
  page: 1,
  limit: 20,
  totalCount: 0,
  totalPages: 1,
};

export const selectSupportFilters = (state: RootState) => selectSupportState(state).filters || {};

export const selectSupportActiveCount = (state: RootState) => {
  const items = selectSupportItems(state);
  return items.filter((item: any) => item.isActive !== false).length;
};
