import { createAsyncThunk } from '@reduxjs/toolkit';
import { searchApi } from '../../services/searchApi';

/**
 * Async Thunk Actions for Search Domain
 */

export const loadSearchList = createAsyncThunk(
  'search/loadList',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      const response = await searchApi.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch search list');
    }
  }
);

export const loadSearchDetails = createAsyncThunk(
  'search/loadDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await searchApi.getById(id);
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch search details');
    }
  }
);

export const saveNewSearch = createAsyncThunk(
  'search/saveNew',
  async (payload: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const response = await searchApi.create(payload);
      dispatch(loadSearchList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create search');
    }
  }
);

export const modifyExistingSearch = createAsyncThunk(
  'search/modifyExisting',
  async ({ id, payload }: { id: string; payload: Record<string, any> }, { dispatch, rejectWithValue }) => {
    try {
      const response = await searchApi.update(id, payload);
      dispatch(loadSearchList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update search');
    }
  }
);

export const removeSearchRecord = createAsyncThunk(
  'search/removeRecord',
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await searchApi.delete(id);
      dispatch(loadSearchList({}));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete search');
    }
  }
);
