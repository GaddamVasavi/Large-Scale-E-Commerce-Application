import { RootState } from '../store';

/**
 * Memoized Redux Selectors for Returns State
 */
export const selectReturnsState = (state: RootState) => (state as any).returns || {};

export const selectReturnsItems = (state: RootState) => selectReturnsState(state).items || [];

export const selectReturnsSelectedItem = (state: RootState) => selectReturnsState(state).selectedItem || null;

export const selectReturnsIsLoading = (state: RootState) => !!selectReturnsState(state).isLoading;

export const selectReturnsError = (state: RootState) => selectReturnsState(state).error || null;

export const selectReturnsPagination = (state: RootState) => selectReturnsState(state).pagination || {
  page: 1,
  limit: 20,
  totalCount: 0,
  totalPages: 1,
};

export const selectReturnsFilters = (state: RootState) => selectReturnsState(state).filters || {};

export const selectReturnsActiveCount = (state: RootState) => {
  const items = selectReturnsItems(state);
  return items.filter((item: any) => item.isActive !== false).length;
};
