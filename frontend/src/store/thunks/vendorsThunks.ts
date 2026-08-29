import { createAsyncThunk } from '@reduxjs/toolkit';
import { vendorsApi } from '../../services/vendorsApi';

/**
 * Async Thunk Actions for Vendors Domain
 */

export const loadVendorsList = createAsyncThunk(
  'vendors/loadList',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      const response = await vendorsApi.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch vendors list');
    }
  }
);

export const loadVendorsDetails = createAsyncThunk(
  'vendors/loadDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await vendorsApi.getById(id);
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch vendors details');
    }
  }
);

export const saveNewVendors = createAsyncThunk(
  'vendors/saveNew',
  async (payload: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const response = await vendorsApi.create(payload);
      dispatch(loadVendorsList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create vendors');
    }
  }
);

export const modifyExistingVendors = createAsyncThunk(
  'vendors/modifyExisting',
  async ({ id, payload }: { id: string; payload: Record<string, any> }, { dispatch, rejectWithValue }) => {
    try {
      const response = await vendorsApi.update(id, payload);
      dispatch(loadVendorsList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update vendors');
    }
  }
);

export const removeVendorsRecord = createAsyncThunk(
  'vendors/removeRecord',
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await vendorsApi.delete(id);
      dispatch(loadVendorsList({}));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete vendors');
    }
  }
);
