import { configureStore } from '@reduxjs/toolkit';
import { authApiSlice } from './api/authSlice';
import { productApiSlice } from './api/productApiSlice';
import { addressApiSlice } from './api/addressApiSlice';
import spinReducer from '../Redux/Slices/SpinSlice';
import { spinApi } from './api/SpinApi';
import { referralApiSlice } from './api/ReferralApi';
import { LogOut } from 'lucide-react';
import { PhonePay } from './api/PhonePay';
 

export const store = configureStore({
  reducer: {
    [authApiSlice.reducerPath]: authApiSlice.reducer,
    [productApiSlice.reducerPath]: productApiSlice.reducer,
    [addressApiSlice.reducerPath]: addressApiSlice.reducer,
    [spinApi.reducerPath]: spinApi.reducer,
    [LogOut.reducerPath]: LogOut.reducer,
    [PhonePay.reducerPath]: PhonePay.reducer,
    

    [referralApiSlice.reducerPath]: referralApiSlice.reducer,



    spin: spinReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApiSlice.middleware,
      productApiSlice.middleware,
      addressApiSlice.middleware,
      spinApi.middleware,
      referralApiSlice.middleware,
      PhonePay.middleware,
    
    ),
});
