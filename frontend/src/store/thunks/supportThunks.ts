import { createAsyncThunk } from '@reduxjs/toolkit';
import { supportApi } from '../../services/supportApi';

/**
 * Async Thunk Actions for Support Domain
 */

export const loadSupportList = createAsyncThunk(
  'support/loadList',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      const response = await supportApi.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch support list');
    }
  }
);

export const loadSupportDetails = createAsyncThunk(
  'support/loadDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await supportApi.getById(id);
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch support details');
    }
  }
);

export const saveNewSupport = createAsyncThunk(
  'support/saveNew',
  async (payload: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const response = await supportApi.create(payload);
      dispatch(loadSupportList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create support');
    }
  }
);

export const modifyExistingSupport = createAsyncThunk(
  'support/modifyExisting',
  async ({ id, payload }: { id: string; payload: Record<string, any> }, { dispatch, rejectWithValue }) => {
    try {
      const response = await supportApi.update(id, payload);
      dispatch(loadSupportList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update support');
    }
  }
);

export const removeSupportRecord = createAsyncThunk(
  'support/removeRecord',
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await supportApi.delete(id);
      dispatch(loadSupportList({}));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete support');
    }
  }
);
