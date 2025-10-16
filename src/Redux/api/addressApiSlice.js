import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const addressApiSlice = createApi({
  reducerPath: 'addressApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL,
    credentials: 'include',
  }),
  tagTypes: ['Address'],
  endpoints: (builder) => ({
    // Get user addresses
    getAddresses: builder.query({
      query: (userId) => `/user/address/${userId}`,
      providesTags: ['Address'],
    }),

    // Add new address
    addAddress: builder.mutation({
      query: (address) => ({
        url: '/user/address/add',
        method: 'PUT',
        body: { address }, 
      }),
      invalidatesTags: ['Address'],
    }),

    // Delete an address
    deleteAddress: builder.mutation({
      query: (addressId) => ({
        url: `/user/address/delete/${addressId}`,
        method: 'PUT',
        providesTags: ['Address'],
      }),
      invalidatesTags: ['Address'],
    }),

    // Get user profile
    getUserProfile: builder.query({
      query: () => '/user/get/profile',
    }),

    // Contact us
    contactUs: builder.mutation({
      query: (contactData) => ({
        url: '/user/contact/us',
        method: 'POST',
        body: contactData,
      }),
    }),
  }),
});

export const {
  useGetAddressesQuery,
  useAddAddressMutation,
  useDeleteAddressMutation,
  useContactUsMutation,
  useGetUserProfileQuery,
} = addressApiSlice;
