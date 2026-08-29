import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { analyticsApi } from '../services/analyticsApi';

/**
 * Custom React Hook for Analytics domain management
 */
export function useAnalytics() {
  const [data, setData] = useState<any[]>([]);
  const [selected, setSelected] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    totalCount: 0,
    totalPages: 1,
  });

  const fetchList = useCallback(async (params: Record<string, any> = {}) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await analyticsApi.getAll(params);
      setData(response.data?.items || response.items || []);
      if (response.pagination) {
        setPagination(response.pagination);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load analytics list');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchById = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await analyticsApi.getById(id);
      setSelected(response.data || response);
      return response.data || response;
    } catch (err: any) {
      setError(err.message || 'Failed to load analytics item');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createItem = useCallback(async (payload: Record<string, any>) => {
    setIsLoading(true);
    try {
      const response = await analyticsApi.create(payload);
      await fetchList();
      return response.data || response;
    } catch (err: any) {
      setError(err.message || 'Failed to create analytics');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchList]);

  const updateItem = useCallback(async (id: string, payload: Record<string, any>) => {
    setIsLoading(true);
    try {
      const response = await analyticsApi.update(id, payload);
      await fetchList();
      return response.data || response;
    } catch (err: any) {
      setError(err.message || 'Failed to update analytics');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchList]);

  const deleteItem = useCallback(async (id: string) => {
    setIsLoading(true);
    try {
      await analyticsApi.delete(id);
      await fetchList();
      return true;
    } catch (err: any) {
      setError(err.message || 'Failed to delete analytics');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [fetchList]);

  return {
    data,
    selected,
    isLoading,
    error,
    pagination,
    fetchList,
    fetchById,
    createItem,
    updateItem,
    deleteItem,
  };
}

export default useAnalytics;
