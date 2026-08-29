import { createAsyncThunk } from '@reduxjs/toolkit';
import { usersApi } from '../../services/usersApi';

/**
 * Async Thunk Actions for Users Domain
 */

export const loadUsersList = createAsyncThunk(
  'users/loadList',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      const response = await usersApi.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch users list');
    }
  }
);

export const loadUsersDetails = createAsyncThunk(
  'users/loadDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await usersApi.getById(id);
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch users details');
    }
  }
);

export const saveNewUsers = createAsyncThunk(
  'users/saveNew',
  async (payload: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const response = await usersApi.create(payload);
      dispatch(loadUsersList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create users');
    }
  }
);

export const modifyExistingUsers = createAsyncThunk(
  'users/modifyExisting',
  async ({ id, payload }: { id: string; payload: Record<string, any> }, { dispatch, rejectWithValue }) => {
    try {
      const response = await usersApi.update(id, payload);
      dispatch(loadUsersList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update users');
    }
  }
);

export const removeUsersRecord = createAsyncThunk(
  'users/removeRecord',
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await usersApi.delete(id);
      dispatch(loadUsersList({}));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete users');
    }
  }
);
