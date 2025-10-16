// // src/Redux/api/authApiSlice.js
// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// export const authApi = createApi({
//   reducerPath: "authApi",
//   baseQuery: fetchBaseQuery({ 
//     baseUrl: "https://shirt-backend-11fx.onrender.com/api/", 
//     credentials: "include" 
//   }),
//   endpoints: (builder) => ({
//     logout: builder.mutation({
//       query: (email) => ({
//         url: "logout",
//         method: "POST",
//         body: { email },
//       }),
//     }),
//   }),
// });

// export const { useLogoutMutation } = authApi;
