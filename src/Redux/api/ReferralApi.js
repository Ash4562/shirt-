import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const referralApiSlice = createApi({
  reducerPath: 'referralApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL,
    credentials: 'include', // important: sends cookies
  }),
  tagTypes: ['Referral'],
  endpoints: (builder) => ({
    getReferral: builder.query({
      query: () => ({
        url: '/user/get/refernce',
        method: 'GET',
      }),
      providesTags: ['Referral'],
    }),
  }),
});

export const { useGetReferralQuery } = referralApiSlice;
