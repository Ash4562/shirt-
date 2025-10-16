// Redux/api/productApiSlice.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const productApiSlice = createApi({
  reducerPath: 'productApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_BASE_URL,
    credentials: 'include',
  }),
  tagTypes: ["LikedProducts", "Products"], 
  endpoints: (builder) => ({
    allProducts: builder.query({
      query: () => ({
        url: '/user/get/all/user/product',
        method: 'GET',
      }),
      providesTags: ["Products"], 
    }),
    getProductById: builder.query({
      query: (id) => ({
        url: `/user/get/product/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: "Products", id }],
    }),
    placeOrder: builder.mutation({
      query: (orderData) => ({
        url: '/user/order/place',
        method: 'POST',
        body: orderData,
      }),
    }),
    getOrders: builder.query({
      query: (id) => ({
        url: `/transaction/Transaction/${id}`,
        method: 'GET',
      }),
    }),
    likeOrder: builder.mutation({
      query: ({ productId }) => ({
        url: '/user/order/like',
        method: 'POST',
        body: { productId },
      }),
      invalidatesTags: ["LikedProducts", "Products"], 
    }),
    verifyCoupon: builder.mutation({
      query: ({ code, total_amount }) => ({
        url: `/coupens?total_amount=${total_amount}&code=${code}`,
        method: 'GET',
      }),
    }),
    addTransaction: builder.mutation({
      query: (payload) => ({
        url: '/payment/addTransaction',
        method: 'POST',
        body: payload,
      }),
    }),

        getPlacedOrders: builder.query({
      query: () => ({
        url: '/user/get/order/place',
        method: 'GET',
      }),
      providesTags: ["Products"], 
    }),
  

  }),
});

export const {
  useAllProductsQuery,
  useGetProductByIdQuery,
  usePlaceOrderMutation,
  useGetOrdersQuery,
  useLikeOrderMutation,
  useVerifyCouponMutation,
  useAddTransactionMutation, 
    useGetPlacedOrdersQuery, 
} = productApiSlice;
