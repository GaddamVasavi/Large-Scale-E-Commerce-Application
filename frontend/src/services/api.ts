import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_URL } from '../utils/constants';
import { RootState } from '../store/store';
import { logout, setCredentials } from '../store/slices/authSlice';

const baseQuery = fetchBaseQuery({
  baseUrl: API_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.accessToken;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWithReauth = async (args: any, api: any, extraOptions: any) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    // Try to get a new token
    const refreshResult = await baseQuery('/auth/refresh-token', api, extraOptions);
    if (refreshResult.data) {
      // Store the new token
      api.dispatch(setCredentials(refreshResult.data as any));
      // Retry the initial query
      result = await baseQuery(args, api, extraOptions);
    } else {
      api.dispatch(logout());
    }
  }
  return result;
};

export const api = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    'User',
    'Product',
    'Category',
    'Brand',
    'Cart',
    'Wishlist',
    'Order',
    'Review',
    'Coupon',
    'Inventory',
    'Payment',
    'Notification',
    'Analytics',
  ],
  endpoints: () => ({}),
});
