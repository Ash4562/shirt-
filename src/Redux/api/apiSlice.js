// Redux/api/apiSlice.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
//  baseUrl: import.meta.env.VITE_API_BASE_URL,
    baseUrl: import.meta.env.VITE_API_BASE_URL,
    credentials: 'include',
   
  }),
   providesTags: ["Address"],

  endpoints: (builder) => ({

    // Register
    registerUser: builder.mutation({
      query: (userData) => ({
        url: '/user/register',
        method: 'POST',
        body: userData,
      }),
    }),

    // OTP verify
    verifyOtp: builder.mutation({
      query: (otpData) => ({
        url: '/user/verify-otp',
        method: 'POST',
        body: otpData,
      }),
    }),

    // Login
    loginUser: builder.mutation({
      query: (loginData) => ({
        url: '/user/login',
        method: 'POST',
        body: loginData,
      }),
    }),

    // Verify Login OTP
    verifyLoginOtp: builder.mutation({
      query: (verifyData) => ({
        url: '/user/login/verify',
        method: 'POST',
        body: verifyData,
      }),
    }),

    // All Products
    allProducts: builder.query({
      query: () => ({
        url: '/user/get/all/user/product',
        method: 'GET',
      }),
    }),

    // Single Product
    getProductById: builder.query({
      query: (id) => ({
        url: `/user/get/product/${id}`,
        method: 'GET',
      }),
    }),

    // Place Order
    placeOrder: builder.mutation({
      query: (orderData) => ({
        url: '/user/order/place',
        method: 'POST',
        body: orderData,
      }),
    }),

    // Orders list
    getOrders: builder.query({
      query: () => ({
        url: '/user/get/order/place',
        method: 'GET',
      }),
    }),

    // Get all addresses
    getAddresses: builder.query({
      query: (userId) => ({
        url: `/user/address/${userId}`,
        method: 'GET',
      }),
      providesTags: ["Address"],
    }),

    // ✅ Add Address (curl format)
    addAddress: builder.mutation({
      query: (address) => ({
        url: '/user/address/add',
        method: 'PUT',
        body: {
          address,  
        },
      }),
      invalidatesTags: ["Address"],
    }),

    // Delete Address
    deleteAddress: builder.mutation({
      query: (addressId) => ({
        url: `/user/address/delete/${addressId}`,
        method: 'PUT',
      }),
      invalidatesTags: ["Address"],
    }),

  }),
});

export const {
  useRegisterUserMutation,
  useVerifyOtpMutation,
  useLoginUserMutation,
  useVerifyLoginOtpMutation,
  useAllProductsQuery,
  useGetOrdersQuery,
  usePlaceOrderMutation,
  useGetProductByIdQuery,
  useGetAddressesQuery,
  useAddAddressMutation,
  useDeleteAddressMutation,
} = apiSlice;
