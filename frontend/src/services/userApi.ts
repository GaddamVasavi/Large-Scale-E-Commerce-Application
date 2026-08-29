import { api } from './api';
import { User, Address, AddressInput, UpdateProfileInput, LoginHistory } from '../types';

export const userApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query<User, void>({
      query: () => '/users/profile',
      providesTags: ['User'],
    }),
    updateProfile: builder.mutation<User, UpdateProfileInput>({
      query: (data) => ({
        url: '/users/profile',
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['User'],
    }),
    updateAvatar: builder.mutation<User, FormData>({
      query: (formData) => ({
        url: '/users/avatar',
        method: 'PUT',
        body: formData,
      }),
      invalidatesTags: ['User'],
    }),
    removeAvatar: builder.mutation<User, void>({
      query: () => ({
        url: '/users/avatar',
        method: 'DELETE',
      }),
      invalidatesTags: ['User'],
    }),
    getAddresses: builder.query<Address[], void>({
      query: () => '/users/addresses',
      providesTags: ['User'],
    }),
    addAddress: builder.mutation<Address, AddressInput>({
      query: (data) => ({
        url: '/users/addresses',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['User'],
    }),
    updateAddress: builder.mutation<Address, { id: string; data: AddressInput }>({
      query: ({ id, data }) => ({
        url: `/users/addresses/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['User'],
    }),
    deleteAddress: builder.mutation<{ message: string }, string>({
      query: (id) => ({
        url: `/users/addresses/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['User'],
    }),
    setDefaultAddress: builder.mutation<Address, string>({
      query: (id) => ({
        url: `/users/addresses/${id}/default`,
        method: 'PUT',
      }),
      invalidatesTags: ['User'],
    }),
    getLoginHistory: builder.query<LoginHistory[], void>({
      query: () => '/users/login-history',
    }),
  }),
});

export const {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useUpdateAvatarMutation,
  useRemoveAvatarMutation,
  useGetAddressesQuery,
  useAddAddressMutation,
  useUpdateAddressMutation,
  useDeleteAddressMutation,
  useSetDefaultAddressMutation,
  useGetLoginHistoryQuery,
} = userApi;
