import { createSlice } from "@reduxjs/toolkit";

const paymentSlice = createSlice({
  name: "payment",
  initialState: {
    loading: false,
    success: false,
    error: null,
    paymentDetails: null,
  },
  reducers: {
    paymentStart: (state) => {
      state.loading = true;
      state.success = false;
      state.error = null;
    },
    paymentSuccess: (state, action) => {
      state.loading = false;
      state.success = true;
      state.paymentDetails = action.payload;
    },
    paymentFailure: (state, action) => {
      state.loading = false;
      state.success = false;
      state.error = action.payload;
    },
    resetPayment: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
      state.paymentDetails = null;
    },
  },
});

export const { paymentStart, paymentSuccess, paymentFailure, resetPayment } = paymentSlice.actions;
export default paymentSlice.reducer;
