import { RootState } from '../store';

/**
 * Memoized Redux Selectors for Users State
 */
export const selectUsersState = (state: RootState) => (state as any).users || {};

export const selectUsersItems = (state: RootState) => selectUsersState(state).items || [];

export const selectUsersSelectedItem = (state: RootState) => selectUsersState(state).selectedItem || null;

export const selectUsersIsLoading = (state: RootState) => !!selectUsersState(state).isLoading;

export const selectUsersError = (state: RootState) => selectUsersState(state).error || null;

export const selectUsersPagination = (state: RootState) => selectUsersState(state).pagination || {
  page: 1,
  limit: 20,
  totalCount: 0,
  totalPages: 1,
};

export const selectUsersFilters = (state: RootState) => selectUsersState(state).filters || {};

export const selectUsersActiveCount = (state: RootState) => {
  const items = selectUsersItems(state);
  return items.filter((item: any) => item.isActive !== false).length;
};
