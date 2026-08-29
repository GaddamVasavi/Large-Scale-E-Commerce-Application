import { RootState } from '../store';

/**
 * Memoized Redux Selectors for Loyalty State
 */
export const selectLoyaltyState = (state: RootState) => (state as any).loyalty || {};

export const selectLoyaltyItems = (state: RootState) => selectLoyaltyState(state).items || [];

export const selectLoyaltySelectedItem = (state: RootState) => selectLoyaltyState(state).selectedItem || null;

export const selectLoyaltyIsLoading = (state: RootState) => !!selectLoyaltyState(state).isLoading;

export const selectLoyaltyError = (state: RootState) => selectLoyaltyState(state).error || null;

export const selectLoyaltyPagination = (state: RootState) => selectLoyaltyState(state).pagination || {
  page: 1,
  limit: 20,
  totalCount: 0,
  totalPages: 1,
};

export const selectLoyaltyFilters = (state: RootState) => selectLoyaltyState(state).filters || {};

export const selectLoyaltyActiveCount = (state: RootState) => {
  const items = selectLoyaltyItems(state);
  return items.filter((item: any) => item.isActive !== false).length;
};
