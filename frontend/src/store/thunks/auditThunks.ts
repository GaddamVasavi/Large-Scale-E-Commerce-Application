import { createAsyncThunk } from '@reduxjs/toolkit';
import { auditApi } from '../../services/auditApi';

/**
 * Async Thunk Actions for Audit Domain
 */

export const loadAuditList = createAsyncThunk(
  'audit/loadList',
  async (params: Record<string, any> = {}, { rejectWithValue }) => {
    try {
      const response = await auditApi.getAll(params);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch audit list');
    }
  }
);

export const loadAuditDetails = createAsyncThunk(
  'audit/loadDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await auditApi.getById(id);
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to fetch audit details');
    }
  }
);

export const saveNewAudit = createAsyncThunk(
  'audit/saveNew',
  async (payload: Record<string, any>, { dispatch, rejectWithValue }) => {
    try {
      const response = await auditApi.create(payload);
      dispatch(loadAuditList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to create audit');
    }
  }
);

export const modifyExistingAudit = createAsyncThunk(
  'audit/modifyExisting',
  async ({ id, payload }: { id: string; payload: Record<string, any> }, { dispatch, rejectWithValue }) => {
    try {
      const response = await auditApi.update(id, payload);
      dispatch(loadAuditList({}));
      return response.data || response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to update audit');
    }
  }
);

export const removeAuditRecord = createAsyncThunk(
  'audit/removeRecord',
  async (id: string, { dispatch, rejectWithValue }) => {
    try {
      await auditApi.delete(id);
      dispatch(loadAuditList({}));
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to delete audit');
    }
  }
);
