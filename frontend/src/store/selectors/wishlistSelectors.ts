import { RootState } from '../store';

/**
 * Memoized Redux Selectors for Wishlist State
 */
export const selectWishlistState = (state: RootState) => (state as any).wishlist || {};

export const selectWishlistItems = (state: RootState) => selectWishlistState(state).items || [];

export const selectWishlistSelectedItem = (state: RootState) => selectWishlistState(state).selectedItem || null;

export const selectWishlistIsLoading = (state: RootState) => !!selectWishlistState(state).isLoading;

export const selectWishlistError = (state: RootState) => selectWishlistState(state).error || null;

export const selectWishlistPagination = (state: RootState) => selectWishlistState(state).pagination || {
  page: 1,
  limit: 20,
  totalCount: 0,
  totalPages: 1,
};

export const selectWishlistFilters = (state: RootState) => selectWishlistState(state).filters || {};

export const selectWishlistActiveCount = (state: RootState) => {
  const items = selectWishlistItems(state);
  return items.filter((item: any) => item.isActive !== false).length;
};
