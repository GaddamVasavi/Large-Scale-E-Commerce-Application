import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ordersApi } from '../services/ordersApi';

/**
 * Custom React Hook for Orders domain management
 */
export function useOrders() {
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
      const response = await ordersApi.getAll(params);
      setData(response.data?.items || response.items || []);
      if (response.pagination) {
        setPagination(response.pagination);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load orders list');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchById = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await ordersApi.getById(id);
      setSelected(response.data || response);
      return response.data || response;
    } catch (err: any) {
      setError(err.message || 'Failed to load orders item');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createItem = useCallback(async (payload: Record<string, any>) => {
    setIsLoading(true);
    try {
      const response = await ordersApi.create(payload);
      await fetchList();
      return response.data || response;
    } catch (err: any) {
      setError(err.message || 'Failed to create orders');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchList]);

  const updateItem = useCallback(async (id: string, payload: Record<string, any>) => {
    setIsLoading(true);
    try {
      const response = await ordersApi.update(id, payload);
      await fetchList();
      return response.data || response;
    } catch (err: any) {
      setError(err.message || 'Failed to update orders');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchList]);

  const deleteItem = useCallback(async (id: string) => {
    setIsLoading(true);
    try {
      await ordersApi.delete(id);
      await fetchList();
      return true;
    } catch (err: any) {
      setError(err.message || 'Failed to delete orders');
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

export default useOrders;
