import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import hotelReducer from "../features/hotels/hotelSlice";
import bookingReducer from "../features/booking/bookingSlice";
import wishlistReducer from "../features/wishlist/wishlistSlice";
import reviewReducer from "../features/reviews/reviewSlice";
import paymentReducer from "../features/payment/paymentSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    hotels: hotelReducer,
    booking: bookingReducer,
    wishlist: wishlistReducer,
    reviews: reviewReducer,
    payment: paymentReducer,
  },
});
