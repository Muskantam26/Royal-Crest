import { createSlice } from "@reduxjs/toolkit";
import { HOTELS_DATA } from "../../constants/mockData";

const initialFilters = {
  location: "",
  priceRange: [200, 5000],
  rating: 0,
  amenities: [],
  searchQuery: "",
};

const hotelSlice = createSlice({
  name: "hotels",
  initialState: {
    hotels: HOTELS_DATA,
    filteredHotels: HOTELS_DATA,
    filters: initialFilters,
    sortBy: "recommended",
    viewType: "grid", // 'grid' | 'list'
    selectedHotel: null,
    selectedRoom: null,
    loading: false,
    error: null,
  },
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
      state.filteredHotels = applyFilters(state.hotels, state.filters, state.sortBy);
    },
    clearFilters: (state) => {
      state.filters = initialFilters;
      state.filteredHotels = applyFilters(state.hotels, initialFilters, state.sortBy);
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
      state.filteredHotels = applyFilters(state.hotels, state.filters, action.payload);
    },
    setViewType: (state, action) => {
      state.viewType = action.payload;
    },
    setSelectedHotel: (state, action) => {
      state.selectedHotel = action.payload;
    },
    setSelectedRoom: (state, action) => {
      state.selectedRoom = action.payload;
    },
  },
});

// Helper function to apply dynamic search, multi-filters, and sorting
function applyFilters(hotels, filters, sortBy) {
  let result = [...hotels];

  // Search Query (covers hotel name, description, and location)
  if (filters.searchQuery.trim()) {
    const query = filters.searchQuery.toLowerCase();
    result = result.filter(
      (hotel) =>
        hotel.name.toLowerCase().includes(query) ||
        hotel.description.toLowerCase().includes(query) ||
        hotel.location.toLowerCase().includes(query)
    );
  }

  // Location Selector
  if (filters.location) {
    result = result.filter(
      (hotel) => hotel.location.toLowerCase() === filters.location.toLowerCase()
    );
  }

  // Price Bounds (checks basePrice)
  if (filters.priceRange) {
    const [min, max] = filters.priceRange;
    result = result.filter(
      (hotel) => hotel.basePrice >= min && hotel.basePrice <= max
    );
  }

  // Rating Threshold
  if (filters.rating > 0) {
    result = result.filter((hotel) => hotel.rating >= filters.rating);
  }

  // Selected Amenities (All selected amenities must be met)
  if (filters.amenities && filters.amenities.length > 0) {
    result = result.filter((hotel) =>
      filters.amenities.every((amenity) => hotel.amenities.includes(amenity))
    );
  }

  // Sorting Logic
  if (sortBy === "price-low-high") {
    result.sort((a, b) => a.basePrice - b.basePrice);
  } else if (sortBy === "price-high-low") {
    result.sort((a, b) => b.basePrice - a.basePrice);
  } else if (sortBy === "rating") {
    result.sort((a, b) => b.rating - a.rating);
  }

  return result;
}

export const {
  setFilters,
  clearFilters,
  setSortBy,
  setViewType,
  setSelectedHotel,
  setSelectedRoom,
} = hotelSlice.actions;

export default hotelSlice.reducer;
