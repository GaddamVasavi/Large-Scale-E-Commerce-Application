import { RootState } from '../store';

/**
 * Memoized Redux Selectors for Vendors State
 */
export const selectVendorsState = (state: RootState) => (state as any).vendors || {};

export const selectVendorsItems = (state: RootState) => selectVendorsState(state).items || [];

export const selectVendorsSelectedItem = (state: RootState) => selectVendorsState(state).selectedItem || null;

export const selectVendorsIsLoading = (state: RootState) => !!selectVendorsState(state).isLoading;

export const selectVendorsError = (state: RootState) => selectVendorsState(state).error || null;

export const selectVendorsPagination = (state: RootState) => selectVendorsState(state).pagination || {
  page: 1,
  limit: 20,
  totalCount: 0,
  totalPages: 1,
};

export const selectVendorsFilters = (state: RootState) => selectVendorsState(state).filters || {};

export const selectVendorsActiveCount = (state: RootState) => {
  const items = selectVendorsItems(state);
  return items.filter((item: any) => item.isActive !== false).length;
};
