import { createAsyncThunk } from '@reduxjs/toolkit';
import { inventoryApi } from '../../services/inventoryApi';

/**
 * Async Thunk Actions for Inventory Domain
 */

export const loadInventoryList = createAsyncThunk(
  'inventory/loadList',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      const response = await inventoryApi.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch inventory list');
    }
  }
);

export const loadInventoryDetails = createAsyncThunk(
  'inventory/loadDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await inventoryApi.getById(id);
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch inventory details');
    }
  }
);

export const saveNewInventory = createAsyncThunk(
  'inventory/saveNew',
  async (payload: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const response = await inventoryApi.create(payload);
      dispatch(loadInventoryList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create inventory');
    }
  }
);

export const modifyExistingInventory = createAsyncThunk(
  'inventory/modifyExisting',
  async ({ id, payload }: { id: string; payload: Record<string, any> }, { dispatch, rejectWithValue }) => {
    try {
      const response = await inventoryApi.update(id, payload);
      dispatch(loadInventoryList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update inventory');
    }
  }
);

export const removeInventoryRecord = createAsyncThunk(
  'inventory/removeRecord',
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await inventoryApi.delete(id);
      dispatch(loadInventoryList({}));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete inventory');
    }
  }
);
