import { createSlice } from "@reduxjs/toolkit";

const reviewSlice = createSlice({
  name: "reviews",
  initialState: {
    userReviews: [
      {
        id: "usr-rev-1",
        hotelId: "royal-crest-london",
        hotelName: "Royal Crest Mayfair",
        rating: 5,
        date: "May 10, 2026",
        comment: "Flawless check-in. The butler took care of my suits immediately. The location is perfect for walking down Bond street."
      }
    ],
    loading: false,
    error: null,
  },
  reducers: {
    addReview: (state, action) => {
      state.userReviews.unshift(action.payload);
    },
  },
});

export const { addReview } = reviewSlice.actions;
export default reviewSlice.reducer;
