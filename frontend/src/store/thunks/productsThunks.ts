import { createAsyncThunk } from '@reduxjs/toolkit';
import { productsApi } from '../../services/productsApi';

/**
 * Async Thunk Actions for Products Domain
 */

export const loadProductsList = createAsyncThunk(
  'products/loadList',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      const response = await productsApi.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch products list');
    }
  }
);

export const loadProductsDetails = createAsyncThunk(
  'products/loadDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await productsApi.getById(id);
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch products details');
    }
  }
);

export const saveNewProducts = createAsyncThunk(
  'products/saveNew',
  async (payload: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const response = await productsApi.create(payload);
      dispatch(loadProductsList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create products');
    }
  }
);

export const modifyExistingProducts = createAsyncThunk(
  'products/modifyExisting',
  async ({ id, payload }: { id: string; payload: Record<string, any> }, { dispatch, rejectWithValue }) => {
    try {
      const response = await productsApi.update(id, payload);
      dispatch(loadProductsList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update products');
    }
  }
);

export const removeProductsRecord = createAsyncThunk(
  'products/removeRecord',
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await productsApi.delete(id);
      dispatch(loadProductsList({}));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete products');
    }
  }
);
