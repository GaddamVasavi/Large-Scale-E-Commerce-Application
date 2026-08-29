import { createAsyncThunk } from '@reduxjs/toolkit';
import { categoriesApi } from '../../services/categoriesApi';

/**
 * Async Thunk Actions for Categories Domain
 */

export const loadCategoriesList = createAsyncThunk(
  'categories/loadList',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      const response = await categoriesApi.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch categories list');
    }
  }
);

export const loadCategoriesDetails = createAsyncThunk(
  'categories/loadDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await categoriesApi.getById(id);
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch categories details');
    }
  }
);

export const saveNewCategories = createAsyncThunk(
  'categories/saveNew',
  async (payload: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const response = await categoriesApi.create(payload);
      dispatch(loadCategoriesList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create categories');
    }
  }
);

export const modifyExistingCategories = createAsyncThunk(
  'categories/modifyExisting',
  async ({ id, payload }: { id: string; payload: Record<string, any> }, { dispatch, rejectWithValue }) => {
    try {
      const response = await categoriesApi.update(id, payload);
      dispatch(loadCategoriesList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update categories');
    }
  }
);

export const removeCategoriesRecord = createAsyncThunk(
  'categories/removeRecord',
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await categoriesApi.delete(id);
      dispatch(loadCategoriesList({}));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete categories');
    }
  }
);
