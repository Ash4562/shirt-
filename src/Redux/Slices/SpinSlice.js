// src/redux/slices/spinSlice.js
import { createSlice } from "@reduxjs/toolkit";

const spinSlice = createSlice({
  name: "spin",
  initialState: {
    discount: null,
  },
  reducers: {
    setDiscount: (state, action) => {
      state.discount = action.payload;
    },
  },
});

export const { setDiscount } = spinSlice.actions;
export default spinSlice.reducer;
