import { RootState } from '../store';

/**
 * Memoized Redux Selectors for Reviews State
 */
export const selectReviewsState = (state: RootState) => (state as any).reviews || {};

export const selectReviewsItems = (state: RootState) => selectReviewsState(state).items || [];

export const selectReviewsSelectedItem = (state: RootState) => selectReviewsState(state).selectedItem || null;

export const selectReviewsIsLoading = (state: RootState) => !!selectReviewsState(state).isLoading;

export const selectReviewsError = (state: RootState) => selectReviewsState(state).error || null;

export const selectReviewsPagination = (state: RootState) => selectReviewsState(state).pagination || {
  page: 1,
  limit: 20,
  totalCount: 0,
  totalPages: 1,
};

export const selectReviewsFilters = (state: RootState) => selectReviewsState(state).filters || {};

export const selectReviewsActiveCount = (state: RootState) => {
  const items = selectReviewsItems(state);
  return items.filter((item: any) => item.isActive !== false).length;
};
