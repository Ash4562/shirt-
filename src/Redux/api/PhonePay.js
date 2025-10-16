import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const PhonePay = createApi({
  reducerPath: "PhonePay", // fixed spelling
  baseQuery: fetchBaseQuery({
   baseUrl: import.meta.env.VITE_API_BASE_URL,
  }),
  endpoints: (builder) => ({
    // 🔹 1. Get Token
    getToken: builder.mutation({
      query: () => ({
        url: "authRoutes/get-token",
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }),
    }),


    // 🔹 2. Initiate Transaction
    initiateTransaction: builder.mutation({
      query: (transactionData) => ({
        url: "payment/initiate",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: transactionData,
      }),
    }),

    // 🔹 3. Verify Payment
    verifyPayment: builder.query({
      query: (transactionId) => ({
        url: `checkOrderStatusRouter/check-status/${transactionId}`,
        method: "GET",
      }),
    }),
  }),
});

// Hooks
export const {
  useGetTokenMutation,
  useInitiateTransactionMutation,
  useVerifyPaymentQuery,
} = PhonePay;
