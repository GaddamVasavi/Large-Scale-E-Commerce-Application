import { createAsyncThunk } from '@reduxjs/toolkit';
import { cartApi } from '../../services/cartApi';

/**
 * Async Thunk Actions for Cart Domain
 */

export const loadCartList = createAsyncThunk(
  'cart/loadList',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      const response = await cartApi.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch cart list');
    }
  }
);

export const loadCartDetails = createAsyncThunk(
  'cart/loadDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await cartApi.getById(id);
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch cart details');
    }
  }
);

export const saveNewCart = createAsyncThunk(
  'cart/saveNew',
  async (payload: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const response = await cartApi.create(payload);
      dispatch(loadCartList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create cart');
    }
  }
);

export const modifyExistingCart = createAsyncThunk(
  'cart/modifyExisting',
  async ({ id, payload }: { id: string; payload: Record<string, any> }, { dispatch, rejectWithValue }) => {
    try {
      const response = await cartApi.update(id, payload);
      dispatch(loadCartList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update cart');
    }
  }
);

export const removeCartRecord = createAsyncThunk(
  'cart/removeRecord',
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await cartApi.delete(id);
      dispatch(loadCartList({}));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete cart');
    }
  }
);
