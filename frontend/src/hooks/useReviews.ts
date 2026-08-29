import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { reviewsApi } from '../services/reviewsApi';

/**
 * Custom React Hook for Reviews domain management
 */
export function useReviews() {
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
      const response = await reviewsApi.getAll(params);
      setData(response.data?.items || response.items || []);
      if (response.pagination) {
        setPagination(response.pagination);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load reviews list');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchById = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await reviewsApi.getById(id);
      setSelected(response.data || response);
      return response.data || response;
    } catch (err: any) {
      setError(err.message || 'Failed to load reviews item');
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createItem = useCallback(async (payload: Record<string, any>) => {
    setIsLoading(true);
    try {
      const response = await reviewsApi.create(payload);
      await fetchList();
      return response.data || response;
    } catch (err: any) {
      setError(err.message || 'Failed to create reviews');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchList]);

  const updateItem = useCallback(async (id: string, payload: Record<string, any>) => {
    setIsLoading(true);
    try {
      const response = await reviewsApi.update(id, payload);
      await fetchList();
      return response.data || response;
    } catch (err: any) {
      setError(err.message || 'Failed to update reviews');
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [fetchList]);

  const deleteItem = useCallback(async (id: string) => {
    setIsLoading(true);
    try {
      await reviewsApi.delete(id);
      await fetchList();
      return true;
    } catch (err: any) {
      setError(err.message || 'Failed to delete reviews');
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

export default useReviews;
