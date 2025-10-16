// Redux/api/authApiSlice.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const authApiSlice = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL,
    credentials: 'include',
  }),
  endpoints: (builder) => ({
    registerUser: builder.mutation({
      query: (userData) => ({
        url: '/user/register',
        method: 'POST',
        body: userData,
      }),
    }),
    verifyOtp: builder.mutation({
      query: (otpData) => ({
        url: '/user/verify-otp',
        method: 'POST',
        body: otpData,
      }),
    }),
    loginUser: builder.mutation({
      query: (loginData) => ({
        url: '/user/login',
        method: 'POST',
        body: loginData,
      }),
    }),
    verifyLoginOtp: builder.mutation({
      query: (verifyData) => ({
        url: '/user/login/verify',
        method: 'POST',
        body: verifyData,
      }),
    }),
    logoutUser: builder.mutation({
      query: () => ({
        url: '/user/logout',
        method: 'POST', 
      
      }),
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useVerifyOtpMutation,
  useLoginUserMutation,
  useVerifyLoginOtpMutation,
  useLogoutUserMutation, 
} = authApiSlice;
