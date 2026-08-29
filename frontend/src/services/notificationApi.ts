import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: `${API_BASE}/notification`,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

export const notificationApi = {
  getAll: async (params: Record<string, any> = {}) => {
    const response = await apiClient.get('/', { params });
    return response.data;
  },

  getById: async (id: string) => {
    const response = await apiClient.get(`/${id}`);
    return response.data;
  },

  create: async (data: Record<string, any>) => {
    const response = await apiClient.post('/', data);
    return response.data;
  },

  update: async (id: string, data: Record<string, any>) => {
    const response = await apiClient.put(`/${id}`, data);
    return response.data;
  },

  delete: async (id: string) => {
    const response = await apiClient.delete(`/${id}`);
    return response.data;
  },

  getStats: async () => {
    const response = await apiClient.get('/statistics');
    return response.data;
  },
};

export default notificationApi;
