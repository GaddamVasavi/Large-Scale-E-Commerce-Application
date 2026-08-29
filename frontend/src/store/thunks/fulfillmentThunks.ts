import { createAsyncThunk } from '@reduxjs/toolkit';
import { fulfillmentApi } from '../../services/fulfillmentApi';

/**
 * Async Thunk Actions for Fulfillment Domain
 */

export const loadFulfillmentList = createAsyncThunk(
  'fulfillment/loadList',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      const response = await fulfillmentApi.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch fulfillment list');
    }
  }
);

export const loadFulfillmentDetails = createAsyncThunk(
  'fulfillment/loadDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await fulfillmentApi.getById(id);
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch fulfillment details');
    }
  }
);

export const saveNewFulfillment = createAsyncThunk(
  'fulfillment/saveNew',
  async (payload: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const response = await fulfillmentApi.create(payload);
      dispatch(loadFulfillmentList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create fulfillment');
    }
  }
);

export const modifyExistingFulfillment = createAsyncThunk(
  'fulfillment/modifyExisting',
  async ({ id, payload }: { id: string; payload: Record<string, any> }, { dispatch, rejectWithValue }) => {
    try {
      const response = await fulfillmentApi.update(id, payload);
      dispatch(loadFulfillmentList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update fulfillment');
    }
  }
);

export const removeFulfillmentRecord = createAsyncThunk(
  'fulfillment/removeRecord',
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await fulfillmentApi.delete(id);
      dispatch(loadFulfillmentList({}));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete fulfillment');
    }
  }
);
