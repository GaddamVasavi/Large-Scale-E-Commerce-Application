import { createAsyncThunk } from '@reduxjs/toolkit';
import { paymentsApi } from '../../services/paymentsApi';

/**
 * Async Thunk Actions for Payments Domain
 */

export const loadPaymentsList = createAsyncThunk(
  'payments/loadList',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      const response = await paymentsApi.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch payments list');
    }
  }
);

export const loadPaymentsDetails = createAsyncThunk(
  'payments/loadDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await paymentsApi.getById(id);
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch payments details');
    }
  }
);

export const saveNewPayments = createAsyncThunk(
  'payments/saveNew',
  async (payload: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const response = await paymentsApi.create(payload);
      dispatch(loadPaymentsList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create payments');
    }
  }
);

export const modifyExistingPayments = createAsyncThunk(
  'payments/modifyExisting',
  async ({ id, payload }: { id: string; payload: Record<string, any> }, { dispatch, rejectWithValue }) => {
    try {
      const response = await paymentsApi.update(id, payload);
      dispatch(loadPaymentsList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update payments');
    }
  }
);

export const removePaymentsRecord = createAsyncThunk(
  'payments/removeRecord',
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await paymentsApi.delete(id);
      dispatch(loadPaymentsList({}));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete payments');
    }
  }
);
