import { RootState } from '../store';

/**
 * Memoized Redux Selectors for Analytics State
 */
export const selectAnalyticsState = (state: RootState) => (state as any).analytics || {};

export const selectAnalyticsItems = (state: RootState) => selectAnalyticsState(state).items || [];

export const selectAnalyticsSelectedItem = (state: RootState) => selectAnalyticsState(state).selectedItem || null;

export const selectAnalyticsIsLoading = (state: RootState) => !!selectAnalyticsState(state).isLoading;

export const selectAnalyticsError = (state: RootState) => selectAnalyticsState(state).error || null;

export const selectAnalyticsPagination = (state: RootState) => selectAnalyticsState(state).pagination || {
  page: 1,
  limit: 20,
  totalCount: 0,
  totalPages: 1,
};

export const selectAnalyticsFilters = (state: RootState) => selectAnalyticsState(state).filters || {};

export const selectAnalyticsActiveCount = (state: RootState) => {
  const items = selectAnalyticsItems(state);
  return items.filter((item: any) => item.isActive !== false).length;
};
