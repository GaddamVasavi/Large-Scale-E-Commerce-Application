import { createAsyncThunk } from '@reduxjs/toolkit';
import { notificationsApi } from '../../services/notificationsApi';

/**
 * Async Thunk Actions for Notifications Domain
 */

export const loadNotificationsList = createAsyncThunk(
  'notifications/loadList',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      const response = await notificationsApi.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch notifications list');
    }
  }
);

export const loadNotificationsDetails = createAsyncThunk(
  'notifications/loadDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await notificationsApi.getById(id);
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch notifications details');
    }
  }
);

export const saveNewNotifications = createAsyncThunk(
  'notifications/saveNew',
  async (payload: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const response = await notificationsApi.create(payload);
      dispatch(loadNotificationsList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create notifications');
    }
  }
);

export const modifyExistingNotifications = createAsyncThunk(
  'notifications/modifyExisting',
  async ({ id, payload }: { id: string; payload: Record<string, any> }, { dispatch, rejectWithValue }) => {
    try {
      const response = await notificationsApi.update(id, payload);
      dispatch(loadNotificationsList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update notifications');
    }
  }
);

export const removeNotificationsRecord = createAsyncThunk(
  'notifications/removeRecord',
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await notificationsApi.delete(id);
      dispatch(loadNotificationsList({}));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete notifications');
    }
  }
);
