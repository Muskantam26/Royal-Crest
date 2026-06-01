import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaStar, FaTimes, FaSlidersH, FaUndo } from "react-icons/fa";
import { setFilters, clearFilters } from "../../features/hotels/hotelSlice";
import { AMENITIES_LIST, LOCATIONS_LIST } from "../../constants/mockData";
import { formatCurrency } from "../../utils/formatters";
import Button from "../common/Button";

/**
 * Reusable premium Sidebar for location/amenity selections, rating filters, and pricing adjustments.
 */
const Sidebar = ({ isMobileOpen, onMobileClose }) => {
  const dispatch = useDispatch();
  const filters = useSelector((state) => state.hotels.filters);

  const handleLocationChange = (e) => {
    dispatch(setFilters({ location: e.target.value }));
  };

  const handlePriceChange = (e) => {
    const val = parseInt(e.target.value);
    dispatch(setFilters({ priceRange: [200, val] }));
  };

  const handleRatingChange = (ratingVal) => {
    dispatch(setFilters({ rating: filters.rating === ratingVal ? 0 : ratingVal }));
  };

  const handleAmenityChange = (amenity) => {
    let updatedAmenities = [...filters.amenities];
    const index = updatedAmenities.indexOf(amenity);
    if (index === -1) {
      updatedAmenities.push(amenity);
    } else {
      updatedAmenities.splice(index, 1);
    }
    dispatch(setFilters({ amenities: updatedAmenities }));
  };

  const handleReset = () => {
    dispatch(clearFilters());
  };

  const sidebarContent = (
    <div className="flex flex-col gap-8 custom-scrollbar">
      {/* Title */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <h3 className="font-serif text-lg text-white font-medium flex items-center gap-2">
          <FaSlidersH className="text-gold-400" size={14} />
          Refine Stay
        </h3>
        <button
          onClick={handleReset}
          className="text-[10px] uppercase tracking-widest text-gold-400 hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
        >
          <FaUndo size={9} /> Reset
        </button>
      </div>

      {/* Location Filter */}
      <div className="flex flex-col gap-2.5">
        <h4 className="text-[10px] uppercase tracking-widest text-gold-500 font-bold">
          Destination
        </h4>
        <select
          value={filters.location}
          onChange={handleLocationChange}
          className="w-full px-4 py-3 bg-neutral-900 border border-white/10 rounded-xs text-xs text-neutral-200 focus:outline-none focus:border-gold-400 appearance-none cursor-pointer"
        >
          <option value="" className="bg-neutral-950 text-neutral-500">All Collections</option>
          {LOCATIONS_LIST.map((loc) => (
            <option key={loc} value={loc} className="bg-neutral-950 text-neutral-200">
              {loc}
            </option>
          ))}
        </select>
      </div>

      {/* Price Bounds Filter */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center text-[10px] uppercase tracking-widest font-bold">
          <span className="text-gold-500">Price Ceiling</span>
          <span className="text-white font-mono">{formatCurrency(filters.priceRange?.[1] || 5000)}</span>
        </div>
        <input
          type="range"
          min="200"
          max="5000"
          step="100"
          value={filters.priceRange?.[1] || 5000}
          onChange={handlePriceChange}
          className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-gold-400"
        />
        <div className="flex justify-between text-[9px] text-neutral-500 font-medium">
          <span>Min: $200</span>
          <span>Max: $5,000</span>
        </div>
      </div>

      {/* Luxury Rating Filters */}
      <div className="flex flex-col gap-2.5">
        <h4 className="text-[10px] uppercase tracking-widest text-gold-500 font-bold">
          Stately Rating
        </h4>
        <div className="flex flex-col gap-1.5">
          {[5, 4, 3].map((stars) => (
            <button
              key={stars}
              onClick={() => handleRatingChange(stars)}
              className={`flex items-center justify-between p-2.5 rounded-xs border text-xs tracking-wider transition-all duration-300 ${
                filters.rating === stars
                  ? "bg-gold-400/10 border-gold-400 text-gold-400"
                  : "border-white/5 bg-neutral-900/40 hover:border-white/10 text-neutral-300"
              } cursor-pointer`}
            >
              <div className="flex items-center gap-1.5">
                <div className="flex items-center text-gold-400 gap-0.5">
                  {Array.from({ length: stars }).map((_, idx) => (
                    <FaStar key={idx} size={10} />
                  ))}
                </div>
                <span className="font-semibold text-neutral-400">& Up</span>
              </div>
              <span className="text-[10px] font-mono opacity-60">({stars}.0+)</span>
            </button>
          ))}
        </div>
      </div>

      {/* Selectable Amenities */}
      <div className="flex flex-col gap-3.5">
        <h4 className="text-[10px] uppercase tracking-widest text-gold-500 font-bold">
          Bespoke Inclusions
        </h4>
        <div className="flex flex-col gap-2.5 max-h-60 overflow-y-auto pr-1 custom-scrollbar">
          {AMENITIES_LIST.map((amenity) => {
            const isChecked = filters.amenities.includes(amenity);
            return (
              <label
                key={amenity}
                className="flex items-center gap-3 text-xs text-neutral-400 hover:text-neutral-200 transition-colors cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => handleAmenityChange(amenity)}
                  className="rounded-xs border-white/10 bg-neutral-900 text-gold-400 focus:ring-gold-400/30 w-4 h-4 cursor-pointer accent-gold-400"
                />
                <span>{amenity}</span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar Layout */}
      <aside className="hidden lg:block w-72 shrink-0 bg-neutral-950/40 border border-white/5 p-6 rounded-xs h-fit sticky top-24 shadow-2xl backdrop-blur-md">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-in Drawer Layout */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={onMobileClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm cursor-pointer"
          />
          <div className="relative w-80 max-w-full bg-neutral-950 border-r border-white/10 p-6 flex flex-col gap-6 h-full shadow-2xl overflow-y-auto z-10 custom-scrollbar animate-slide-in">
            <button
              onClick={onMobileClose}
              className="absolute top-4 right-4 text-neutral-400 hover:text-gold-400 p-2 cursor-pointer"
              aria-label="Close sidebar drawer"
            >
              <FaTimes size={16} />
            </button>
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
