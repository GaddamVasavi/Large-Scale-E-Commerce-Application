import { RootState } from '../store';

/**
 * Memoized Redux Selectors for Audit State
 */
export const selectAuditState = (state: RootState) => (state as any).audit || {};

export const selectAuditItems = (state: RootState) => selectAuditState(state).items || [];

export const selectAuditSelectedItem = (state: RootState) => selectAuditState(state).selectedItem || null;

export const selectAuditIsLoading = (state: RootState) => !!selectAuditState(state).isLoading;

export const selectAuditError = (state: RootState) => selectAuditState(state).error || null;

export const selectAuditPagination = (state: RootState) => selectAuditState(state).pagination || {
  page: 1,
  limit: 20,
  totalCount: 0,
  totalPages: 1,
};

export const selectAuditFilters = (state: RootState) => selectAuditState(state).filters || {};

export const selectAuditActiveCount = (state: RootState) => {
  const items = selectAuditItems(state);
  return items.filter((item: any) => item.isActive !== false).length;
};
