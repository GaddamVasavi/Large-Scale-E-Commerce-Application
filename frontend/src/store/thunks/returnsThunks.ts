import { createAsyncThunk } from '@reduxjs/toolkit';
import { returnsApi } from '../../services/returnsApi';

/**
 * Async Thunk Actions for Returns Domain
 */

export const loadReturnsList = createAsyncThunk(
  'returns/loadList',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      const response = await returnsApi.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch returns list');
    }
  }
);

export const loadReturnsDetails = createAsyncThunk(
  'returns/loadDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await returnsApi.getById(id);
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch returns details');
    }
  }
);

export const saveNewReturns = createAsyncThunk(
  'returns/saveNew',
  async (payload: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const response = await returnsApi.create(payload);
      dispatch(loadReturnsList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create returns');
    }
  }
);

export const modifyExistingReturns = createAsyncThunk(
  'returns/modifyExisting',
  async ({ id, payload }: { id: string; payload: Record<string, any> }, { dispatch, rejectWithValue }) => {
    try {
      const response = await returnsApi.update(id, payload);
      dispatch(loadReturnsList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update returns');
    }
  }
);

export const removeReturnsRecord = createAsyncThunk(
  'returns/removeRecord',
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await returnsApi.delete(id);
      dispatch(loadReturnsList({}));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete returns');
    }
  }
);
