import { createAsyncThunk } from '@reduxjs/toolkit';
import { ordersApi } from '../../services/ordersApi';

/**
 * Async Thunk Actions for Orders Domain
 */

export const loadOrdersList = createAsyncThunk(
  'orders/loadList',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      const response = await ordersApi.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch orders list');
    }
  }
);

export const loadOrdersDetails = createAsyncThunk(
  'orders/loadDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await ordersApi.getById(id);
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch orders details');
    }
  }
);

export const saveNewOrders = createAsyncThunk(
  'orders/saveNew',
  async (payload: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const response = await ordersApi.create(payload);
      dispatch(loadOrdersList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create orders');
    }
  }
);

export const modifyExistingOrders = createAsyncThunk(
  'orders/modifyExisting',
  async ({ id, payload }: { id: string; payload: Record<string, any> }, { dispatch, rejectWithValue }) => {
    try {
      const response = await ordersApi.update(id, payload);
      dispatch(loadOrdersList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update orders');
    }
  }
);

export const removeOrdersRecord = createAsyncThunk(
  'orders/removeRecord',
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await ordersApi.delete(id);
      dispatch(loadOrdersList({}));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete orders');
    }
  }
);
