import { createAsyncThunk } from '@reduxjs/toolkit';
import { promotionsApi } from '../../services/promotionsApi';

/**
 * Async Thunk Actions for Promotions Domain
 */

export const loadPromotionsList = createAsyncThunk(
  'promotions/loadList',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      const response = await promotionsApi.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch promotions list');
    }
  }
);

export const loadPromotionsDetails = createAsyncThunk(
  'promotions/loadDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await promotionsApi.getById(id);
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch promotions details');
    }
  }
);

export const saveNewPromotions = createAsyncThunk(
  'promotions/saveNew',
  async (payload: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const response = await promotionsApi.create(payload);
      dispatch(loadPromotionsList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create promotions');
    }
  }
);

export const modifyExistingPromotions = createAsyncThunk(
  'promotions/modifyExisting',
  async ({ id, payload }: { id: string; payload: Record<string, any> }, { dispatch, rejectWithValue }) => {
    try {
      const response = await promotionsApi.update(id, payload);
      dispatch(loadPromotionsList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update promotions');
    }
  }
);

export const removePromotionsRecord = createAsyncThunk(
  'promotions/removeRecord',
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await promotionsApi.delete(id);
      dispatch(loadPromotionsList({}));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete promotions');
    }
  }
);
