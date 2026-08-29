import { createAsyncThunk } from '@reduxjs/toolkit';
import { loyaltyApi } from '../../services/loyaltyApi';

/**
 * Async Thunk Actions for Loyalty Domain
 */

export const loadLoyaltyList = createAsyncThunk(
  'loyalty/loadList',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      const response = await loyaltyApi.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch loyalty list');
    }
  }
);

export const loadLoyaltyDetails = createAsyncThunk(
  'loyalty/loadDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await loyaltyApi.getById(id);
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch loyalty details');
    }
  }
);

export const saveNewLoyalty = createAsyncThunk(
  'loyalty/saveNew',
  async (payload: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const response = await loyaltyApi.create(payload);
      dispatch(loadLoyaltyList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create loyalty');
    }
  }
);

export const modifyExistingLoyalty = createAsyncThunk(
  'loyalty/modifyExisting',
  async ({ id, payload }: { id: string; payload: Record<string, any> }, { dispatch, rejectWithValue }) => {
    try {
      const response = await loyaltyApi.update(id, payload);
      dispatch(loadLoyaltyList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update loyalty');
    }
  }
);

export const removeLoyaltyRecord = createAsyncThunk(
  'loyalty/removeRecord',
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await loyaltyApi.delete(id);
      dispatch(loadLoyaltyList({}));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete loyalty');
    }
  }
);
