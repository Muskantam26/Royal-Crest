import { createSlice } from "@reduxjs/toolkit";

const getSavedWishlist = () => {
  try {
    const saved = localStorage.getItem("royal_crest_wishlist");
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error("Failed to load wishlist:", e);
  }
  return ["royal-crest-dubai"]; // Initial nice default item
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    items: getSavedWishlist(),
  },
  reducers: {
    toggleWishlist: (state, action) => {
      const hotelId = action.payload;
      const index = state.items.indexOf(hotelId);
      if (index === -1) {
        state.items.push(hotelId);
      } else {
        state.items.splice(index, 1);
      }
      try {
        localStorage.setItem("royal_crest_wishlist", JSON.stringify(state.items));
      } catch (e) {
        console.error("Failed to persist wishlist changes:", e);
      }
    },
  },
});

export const { toggleWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
