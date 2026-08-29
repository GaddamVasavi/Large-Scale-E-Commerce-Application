import { RootState } from '../store';

/**
 * Memoized Redux Selectors for Auth State
 */
export const selectAuthState = (state: RootState) => (state as any).auth || {};

export const selectAuthItems = (state: RootState) => selectAuthState(state).items || [];

export const selectAuthSelectedItem = (state: RootState) => selectAuthState(state).selectedItem || null;

export const selectAuthIsLoading = (state: RootState) => !!selectAuthState(state).isLoading;

export const selectAuthError = (state: RootState) => selectAuthState(state).error || null;

export const selectAuthPagination = (state: RootState) => selectAuthState(state).pagination || {
  page: 1,
  limit: 20,
  totalCount: 0,
  totalPages: 1,
};

export const selectAuthFilters = (state: RootState) => selectAuthState(state).filters || {};

export const selectAuthActiveCount = (state: RootState) => {
  const items = selectAuthItems(state);
  return items.filter((item: any) => item.isActive !== false).length;
};
