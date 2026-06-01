import { createSlice } from "@reduxjs/toolkit";

const getSavedBookings = () => {
  try {
    const saved = localStorage.getItem("royal_crest_bookings");
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error("Failed to load historical bookings:", e);
  }
  // Provide an initial realistic past booking for premium aesthetics
  return [
    {
      id: "BK-8832-99",
      hotelId: "royal-crest-paris",
      hotelName: "Royal Crest George V",
      location: "Paris, France",
      roomId: "rc-paris-deluxe",
      roomName: "Deluxe Parisian Room",
      checkIn: "2026-04-10",
      checkOut: "2026-04-14",
      guests: 2,
      nights: 4,
      pricePerNight: 720,
      totalPrice: 2880,
      status: "completed",
      paymentMethod: "Visa ending in 4242",
      bookingDate: "2026-03-15",
    }
  ];
};

const bookingSlice = createSlice({
  name: "booking",
  initialState: {
    activeBooking: null, // Draft checkout booking details
    userBookings: getSavedBookings(),
    loading: false,
    error: null,
  },
  reducers: {
    setActiveBooking: (state, action) => {
      state.activeBooking = action.payload;
    },
    clearActiveBooking: (state) => {
      state.activeBooking = null;
    },
    addBooking: (state, action) => {
      state.userBookings.unshift(action.payload);
      try {
        localStorage.setItem("royal_crest_bookings", JSON.stringify(state.userBookings));
      } catch (e) {
        console.error("Failed to persist new booking:", e);
      }
    },
    cancelBooking: (state, action) => {
      const index = state.userBookings.findIndex((b) => b.id === action.payload);
      if (index !== -1) {
        state.userBookings[index].status = "cancelled";
        try {
          localStorage.setItem("royal_crest_bookings", JSON.stringify(state.userBookings));
        } catch (e) {
          console.error("Failed to persist booking cancellation:", e);
        }
      }
    },
  },
});

export const { setActiveBooking, clearActiveBooking, addBooking, cancelBooking } = bookingSlice.actions;
export default bookingSlice.reducer;
