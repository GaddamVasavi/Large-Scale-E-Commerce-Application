import { createAsyncThunk } from '@reduxjs/toolkit';
import { analyticsApi } from '../../services/analyticsApi';

/**
 * Async Thunk Actions for Analytics Domain
 */

export const loadAnalyticsList = createAsyncThunk(
  'analytics/loadList',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      const response = await analyticsApi.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch analytics list');
    }
  }
);

export const loadAnalyticsDetails = createAsyncThunk(
  'analytics/loadDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await analyticsApi.getById(id);
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch analytics details');
    }
  }
);

export const saveNewAnalytics = createAsyncThunk(
  'analytics/saveNew',
  async (payload: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const response = await analyticsApi.create(payload);
      dispatch(loadAnalyticsList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create analytics');
    }
  }
);

export const modifyExistingAnalytics = createAsyncThunk(
  'analytics/modifyExisting',
  async ({ id, payload }: { id: string; payload: Record<string, any> }, { dispatch, rejectWithValue }) => {
    try {
      const response = await analyticsApi.update(id, payload);
      dispatch(loadAnalyticsList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update analytics');
    }
  }
);

export const removeAnalyticsRecord = createAsyncThunk(
  'analytics/removeRecord',
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await analyticsApi.delete(id);
      dispatch(loadAnalyticsList({}));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete analytics');
    }
  }
);
