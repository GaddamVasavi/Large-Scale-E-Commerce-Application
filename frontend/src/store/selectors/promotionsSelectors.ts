import { RootState } from '../store';

/**
 * Memoized Redux Selectors for Promotions State
 */
export const selectPromotionsState = (state: RootState) => (state as any).promotions || {};

export const selectPromotionsItems = (state: RootState) => selectPromotionsState(state).items || [];

export const selectPromotionsSelectedItem = (state: RootState) => selectPromotionsState(state).selectedItem || null;

export const selectPromotionsIsLoading = (state: RootState) => !!selectPromotionsState(state).isLoading;

export const selectPromotionsError = (state: RootState) => selectPromotionsState(state).error || null;

export const selectPromotionsPagination = (state: RootState) => selectPromotionsState(state).pagination || {
  page: 1,
  limit: 20,
  totalCount: 0,
  totalPages: 1,
};

export const selectPromotionsFilters = (state: RootState) => selectPromotionsState(state).filters || {};

export const selectPromotionsActiveCount = (state: RootState) => {
  const items = selectPromotionsItems(state);
  return items.filter((item: any) => item.isActive !== false).length;
};
