// src/Redux/api/cartApiSlice.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Base URL

export const cartApi = createApi({
  reducerPath: 'cartApi',
  baseQuery: fetchBaseQuery({
     baseUrl: import.meta.env.VITE_API_BASE_URL,

    prepareHeaders: (headers, { getState }) => {
      // Attach token from cookies or state
      const token = document.cookie
        .split('; ')
        .find(row => row.startsWith('User_token='))
        ?.split('=')[1];
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Cart'],
  endpoints: (builder) => ({
    // Get Cart Items
    getCart: builder.query({
      query: () => '/cart/get',
      providesTags: ['Cart'],
    }),

    // Add to Cart
    addToCart: builder.mutation({
      query: ({ productId, quantity }) => ({
        url: '/cart/add',
        method: 'POST',
        body: { productId, quantity },
      }),
      invalidatesTags: ['Cart'],
    }),

    // Remove from Cart
    removeFromCart: builder.mutation({
      query: ({ productId }) => ({
        url: '/cart/remove',
        method: 'DELETE',
        body: { productId },
      }),
      invalidatesTags: ['Cart'],
    }),
  }),
});

// Export hooks for components
export const {
  useGetCartQuery,
  useAddToCartMutation,
  useRemoveFromCartMutation,
} = cartApi;
