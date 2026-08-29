import { RootState } from '../store';

/**
 * Memoized Redux Selectors for Notifications State
 */
export const selectNotificationsState = (state: RootState) => (state as any).notifications || {};

export const selectNotificationsItems = (state: RootState) => selectNotificationsState(state).items || [];

export const selectNotificationsSelectedItem = (state: RootState) => selectNotificationsState(state).selectedItem || null;

export const selectNotificationsIsLoading = (state: RootState) => !!selectNotificationsState(state).isLoading;

export const selectNotificationsError = (state: RootState) => selectNotificationsState(state).error || null;

export const selectNotificationsPagination = (state: RootState) => selectNotificationsState(state).pagination || {
  page: 1,
  limit: 20,
  totalCount: 0,
  totalPages: 1,
};

export const selectNotificationsFilters = (state: RootState) => selectNotificationsState(state).filters || {};

export const selectNotificationsActiveCount = (state: RootState) => {
  const items = selectNotificationsItems(state);
  return items.filter((item: any) => item.isActive !== false).length;
};
