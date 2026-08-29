import { createAsyncThunk } from '@reduxjs/toolkit';
import { reviewsApi } from '../../services/reviewsApi';

/**
 * Async Thunk Actions for Reviews Domain
 */

export const loadReviewsList = createAsyncThunk(
  'reviews/loadList',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      const response = await reviewsApi.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch reviews list');
    }
  }
);

export const loadReviewsDetails = createAsyncThunk(
  'reviews/loadDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await reviewsApi.getById(id);
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch reviews details');
    }
  }
);

export const saveNewReviews = createAsyncThunk(
  'reviews/saveNew',
  async (payload: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const response = await reviewsApi.create(payload);
      dispatch(loadReviewsList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create reviews');
    }
  }
);

export const modifyExistingReviews = createAsyncThunk(
  'reviews/modifyExisting',
  async ({ id, payload }: { id: string; payload: Record<string, any> }, { dispatch, rejectWithValue }) => {
    try {
      const response = await reviewsApi.update(id, payload);
      dispatch(loadReviewsList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update reviews');
    }
  }
);

export const removeReviewsRecord = createAsyncThunk(
  'reviews/removeRecord',
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await reviewsApi.delete(id);
      dispatch(loadReviewsList({}));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete reviews');
    }
  }
);
