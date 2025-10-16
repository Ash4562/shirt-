// src/Redux/api/productApiSlice.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const Transaction = createApi({
  reducerPath: "productApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL,
  }),
  endpoints: (builder) => ({
    addTransaction: builder.mutation({
      query: (transactionData) => ({
        url: "/transaction/addTransaction",
        method: "POST",
        body: transactionData,
        headers: {
          "Content-Type": "application/json",
        },
      }),
    }),
   
  }),
});

export const { usetransmuation } = Transaction;
