import { createAsyncThunk } from '@reduxjs/toolkit';
import { wishlistApi } from '../../services/wishlistApi';

/**
 * Async Thunk Actions for Wishlist Domain
 */

export const loadWishlistList = createAsyncThunk(
  'wishlist/loadList',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      const response = await wishlistApi.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch wishlist list');
    }
  }
);

export const loadWishlistDetails = createAsyncThunk(
  'wishlist/loadDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await wishlistApi.getById(id);
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch wishlist details');
    }
  }
);

export const saveNewWishlist = createAsyncThunk(
  'wishlist/saveNew',
  async (payload: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const response = await wishlistApi.create(payload);
      dispatch(loadWishlistList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create wishlist');
    }
  }
);

export const modifyExistingWishlist = createAsyncThunk(
  'wishlist/modifyExisting',
  async ({ id, payload }: { id: string; payload: Record<string, any> }, { dispatch, rejectWithValue }) => {
    try {
      const response = await wishlistApi.update(id, payload);
      dispatch(loadWishlistList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update wishlist');
    }
  }
);

export const removeWishlistRecord = createAsyncThunk(
  'wishlist/removeRecord',
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await wishlistApi.delete(id);
      dispatch(loadWishlistList({}));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete wishlist');
    }
  }
);
