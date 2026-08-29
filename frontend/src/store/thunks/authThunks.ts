import { createAsyncThunk } from '@reduxjs/toolkit';
import { authApi } from '../../services/authApi';

/**
 * Async Thunk Actions for Auth Domain
 */

export const loadAuthList = createAsyncThunk(
  'auth/loadList',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      const response = await authApi.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch auth list');
    }
  }
);

export const loadAuthDetails = createAsyncThunk(
  'auth/loadDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await authApi.getById(id);
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch auth details');
    }
  }
);

export const saveNewAuth = createAsyncThunk(
  'auth/saveNew',
  async (payload: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const response = await authApi.create(payload);
      dispatch(loadAuthList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create auth');
    }
  }
);

export const modifyExistingAuth = createAsyncThunk(
  'auth/modifyExisting',
  async ({ id, payload }: { id: string; payload: Record<string, any> }, { dispatch, rejectWithValue }) => {
    try {
      const response = await authApi.update(id, payload);
      dispatch(loadAuthList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update auth');
    }
  }
);

export const removeAuthRecord = createAsyncThunk(
  'auth/removeRecord',
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await authApi.delete(id);
      dispatch(loadAuthList({}));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete auth');
    }
  }
);
