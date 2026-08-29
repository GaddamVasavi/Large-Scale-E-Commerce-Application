import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { returnsApi } from '../services/returnsApi';

/**
 * Custom React Hook for Returns domain management
 */
export function useReturns() {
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
      const response = await returnsApi.getAll(params);
      setData(response.data?.items || response.items || []);
      if (response.pagination) {
        setPagination(response.pagination);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load returns list');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchById = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await returnsApi.getById(id);
      setSelected(response.data || response);
      return response.data || response;
    } catch (err: any) {
      setError(err.message || 'Failed to load returns item');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createItem = useCallback(async (payload: Record<string, any>) => {
    setIsLoading(true);
    try {
      const response = await returnsApi.create(payload);
      await fetchList();
      return response.data || response;
    } catch (err: any) {
      setError(err.message || 'Failed to create returns');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchList]);

  const updateItem = useCallback(async (id: string, payload: Record<string, any>) => {
    setIsLoading(true);
    try {
      const response = await returnsApi.update(id, payload);
      await fetchList();
      return response.data || response;
    } catch (err: any) {
      setError(err.message || 'Failed to update returns');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchList]);

  const deleteItem = useCallback(async (id: string) => {
    setIsLoading(true);
    try {
      await returnsApi.delete(id);
      await fetchList();
      return true;
    } catch (err: any) {
      setError(err.message || 'Failed to delete returns');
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

export default useReturns;
