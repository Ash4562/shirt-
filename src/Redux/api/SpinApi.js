// src/redux/api/spinApi.js
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const spinApi = createApi({
  reducerPath: "spinApi",
  baseQuery: fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_BASE_URL,
    credentials: 'include',

    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    updateSpin: builder.mutation({
      query: (spinData) => ({
        url: "/user/update/spin",
        method: "PUT",
          body: { spin: spinData }
      }),
    }),
  }),
});

export const { useUpdateSpinMutation } = spinApi;
