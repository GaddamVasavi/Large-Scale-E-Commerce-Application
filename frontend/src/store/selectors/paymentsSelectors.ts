import { RootState } from '../store';

/**
 * Memoized Redux Selectors for Payments State
 */
export const selectPaymentsState = (state: RootState) => (state as any).payments || {};

export const selectPaymentsItems = (state: RootState) => selectPaymentsState(state).items || [];

export const selectPaymentsSelectedItem = (state: RootState) => selectPaymentsState(state).selectedItem || null;

export const selectPaymentsIsLoading = (state: RootState) => !!selectPaymentsState(state).isLoading;

export const selectPaymentsError = (state: RootState) => selectPaymentsState(state).error || null;

export const selectPaymentsPagination = (state: RootState) => selectPaymentsState(state).pagination || {
  page: 1,
  limit: 20,
  totalCount: 0,
  totalPages: 1,
};

export const selectPaymentsFilters = (state: RootState) => selectPaymentsState(state).filters || {};

export const selectPaymentsActiveCount = (state: RootState) => {
  const items = selectPaymentsItems(state);
  return items.filter((item: any) => item.isActive !== false).length;
};
