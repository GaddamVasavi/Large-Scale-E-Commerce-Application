import { RootState } from '../store';

/**
 * Memoized Redux Selectors for Fulfillment State
 */
export const selectFulfillmentState = (state: RootState) => (state as any).fulfillment || {};

export const selectFulfillmentItems = (state: RootState) => selectFulfillmentState(state).items || [];

export const selectFulfillmentSelectedItem = (state: RootState) => selectFulfillmentState(state).selectedItem || null;

export const selectFulfillmentIsLoading = (state: RootState) => !!selectFulfillmentState(state).isLoading;

export const selectFulfillmentError = (state: RootState) => selectFulfillmentState(state).error || null;

export const selectFulfillmentPagination = (state: RootState) => selectFulfillmentState(state).pagination || {
  page: 1,
  limit: 20,
  totalCount: 0,
  totalPages: 1,
};

export const selectFulfillmentFilters = (state: RootState) => selectFulfillmentState(state).filters || {};

export const selectFulfillmentActiveCount = (state: RootState) => {
  const items = selectFulfillmentItems(state);
  return items.filter((item: any) => item.isActive !== false).length;
};
