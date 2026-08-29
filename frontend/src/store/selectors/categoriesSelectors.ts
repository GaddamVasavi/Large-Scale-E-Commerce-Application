import { RootState } from '../store';

/**
 * Memoized Redux Selectors for Categories State
 */
export const selectCategoriesState = (state: RootState) => (state as any).categories || {};

export const selectCategoriesItems = (state: RootState) => selectCategoriesState(state).items || [];

export const selectCategoriesSelectedItem = (state: RootState) => selectCategoriesState(state).selectedItem || null;

export const selectCategoriesIsLoading = (state: RootState) => !!selectCategoriesState(state).isLoading;

export const selectCategoriesError = (state: RootState) => selectCategoriesState(state).error || null;

export const selectCategoriesPagination = (state: RootState) => selectCategoriesState(state).pagination || {
  page: 1,
  limit: 20,
  totalCount: 0,
  totalPages: 1,
};

export const selectCategoriesFilters = (state: RootState) => selectCategoriesState(state).filters || {};

export const selectCategoriesActiveCount = (state: RootState) => {
  const items = selectCategoriesItems(state);
  return items.filter((item: any) => item.isActive !== false).length;
};
