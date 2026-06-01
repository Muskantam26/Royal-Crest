import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FaThLarge, FaList, FaSearch, FaChevronLeft, FaChevronRight, FaSlidersH, FaSearchMinus } from "react-icons/fa";
import { setFilters, setSortBy, setViewType } from "../../features/hotels/hotelSlice";
import { useDebounce } from "../../hooks/useDebounce";
import { getRoute } from "../../constants/routes";
import MainLayout from "../../layouts/MainLayout";
import SectionTitle from "../../components/common/SectionTitle";
import Sidebar from "../../components/layout/Sidebar";
import HotelCard from "../../components/cards/HotelCard";
import EmptyState from "../../components/common/EmptyState";
import Skeleton from "../../components/common/Skeleton";
import Button from "../../components/common/Button";
import { formatCurrency } from "../../utils/formatters";

/**
 * Premium Hotels listing page with fully reactive sidebar filters, grid/list view toggle, debounced search, and pagination.
 */
const HotelsPage = () => {
  const dispatch = useDispatch();
  
  // Grab state from Redux
  const { filteredHotels, filters, sortBy, viewType } = useSelector((state) => state.hotels);
  
  // Local states
  const [searchInput, setSearchInput] = useState(filters.searchQuery || "");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [isPageLoading, setIsPageLoading] = useState(false);
  
  const debouncedSearch = useDebounce(searchInput, 400);
  const itemsPerPage = 6;

  // Sync debounced search to Redux
  useEffect(() => {
    dispatch(setFilters({ searchQuery: debouncedSearch }));
    setCurrentPage(1);
  }, [debouncedSearch, dispatch]);

  // Simulate smooth card reloading during filters application
  useEffect(() => {
    setIsPageLoading(true);
    const timer = setTimeout(() => {
      setIsPageLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [filters, sortBy]);

  // Pagination indexing
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentStays = filteredHotels.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredHotels.length / itemsPerPage);

  const handlePageChange = (pageNo) => {
    setIsPageLoading(true);
    window.scrollTo({ top: 300, behavior: "smooth" });
    setTimeout(() => {
      setCurrentPage(pageNo);
      setIsPageLoading(false);
    }, 400);
  };

  return (
    <MainLayout>
      {/* Immersive Sub-Header Background */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1920&q=80"
            alt="Royal Crest Destinations"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-neutral-950/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 text-center px-6">
          <span className="text-[10px] uppercase tracking-[0.3em] text-gold-400 font-bold block mb-2">
            The Stately Portfolios
          </span>
          <h1 className="font-serif text-3xl md:text-5xl text-white font-normal tracking-wide">
            Explore Stately Sanctums
          </h1>
        </div>
      </section>

      {/* Main Listing Workspace */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Sidebar Filter Column */}
          <Sidebar
            isMobileOpen={isMobileFilterOpen}
            onMobileClose={() => setIsMobileFilterOpen(false)}
          />

          {/* Right Listings Column */}
          <div className="flex-1 flex flex-col gap-6">
            
            {/* Control Panel (Search bar, view switcher, sorter) */}
            <div className="glass-card border border-white/5 p-4 rounded-xs flex flex-col md:flex-row gap-4 items-center justify-between shadow-xl">
              
              {/* Live search input */}
              <div className="relative w-full md:w-80 flex items-center">
                <div className="absolute left-4 text-neutral-500">
                  <FaSearch size={14} />
                </div>
                <input
                  type="text"
                  placeholder="Search hotel names or locations..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-neutral-900/60 border border-white/10 rounded-xs text-xs text-neutral-200 focus:outline-none focus:border-gold-400 transition-colors"
                />
              </div>

              {/* Layout triggers, mobile drawers, sorters */}
              <div className="flex items-center justify-between md:justify-end gap-4 w-full md:w-auto text-xs">
                
                {/* Mobile Filter Button */}
                <button
                  onClick={() => setIsMobileFilterOpen(true)}
                  className="lg:hidden flex items-center gap-1.5 px-3 py-2 bg-neutral-900 border border-white/10 text-gold-400 font-semibold rounded-xs"
                >
                  <FaSlidersH size={12} /> Refine
                </button>

                {/* Sorter selection */}
                <div className="flex items-center gap-2">
                  <span className="text-neutral-500 font-medium">Sort By:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => dispatch(setSortBy(e.target.value))}
                    className="bg-neutral-900 border border-white/10 px-3 py-2 text-xs text-neutral-200 rounded-xs focus:outline-none focus:border-gold-400 appearance-none pr-8 relative cursor-pointer"
                  >
                    <option value="recommended">Recommended</option>
                    <option value="price-low-high">Price: Low to High</option>
                    <option value="price-high-low">Price: High to Low</option>
                    <option value="rating">Class Rating</option>
                  </select>
                </div>

                {/* Grid / List switcher */}
                <div className="hidden sm:flex items-center border border-white/10 rounded-xs overflow-hidden shrink-0">
                  <button
                    onClick={() => dispatch(setViewType("grid"))}
                    className={`p-2.5 transition-colors cursor-pointer ${
                      viewType === "grid" ? "bg-gold-400 text-black" : "text-neutral-400 hover:text-white bg-neutral-900/40"
                    }`}
                    title="Grid View"
                  >
                    <FaThLarge size={12} />
                  </button>
                  <button
                    onClick={() => dispatch(setViewType("list"))}
                    className={`p-2.5 transition-colors cursor-pointer ${
                      viewType === "list" ? "bg-gold-400 text-black" : "text-neutral-400 hover:text-white bg-neutral-900/40"
                    }`}
                    title="List View"
                  >
                    <FaList size={12} />
                  </button>
                </div>

              </div>

            </div>

            {/* Total Stays Found Counter */}
            <div className="text-xs text-neutral-500 font-medium tracking-wide">
              Showing <span className="text-white font-bold font-mono">{filteredHotels.length}</span> luxury stays available in our portfolios.
            </div>

            {/* Core listing cards grids */}
            {isPageLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Skeleton variant="card" count={4} />
              </div>
            ) : filteredHotels.length === 0 ? (
              <EmptyState
                title="No Stays Located"
                message="We could not locate any stately collections matching your selected destination bounds, price ceilings, or inclusions."
                icon={FaSearchMinus}
                actionText="RESET REFINE CRITERIA"
                onActionClick={() => {
                  setSearchInput("");
                  dispatch(setFilters({ searchQuery: "" }));
                  dispatch(setSortBy("recommended"));
                  dispatch(setFilters({ location: "", priceRange: [200, 5000], rating: 0, amenities: [] }));
                }}
              />
            ) : viewType === "list" ? (
              <div className="flex flex-col gap-6">
                {currentStays.map((hotel) => (
                  <div key={hotel.id} className="lg:h-72">
                    {/* Reuse HotelCard but inside a custom list structure if they toggle list view */}
                    <div className="glass-card flex flex-col md:flex-row h-full overflow-hidden hover:border-gold-400/20 transition-all duration-300">
                      <img src={hotel.image} className="w-full md:w-1/3 object-cover" alt={hotel.name} />
                      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <h3 className="font-serif text-xl text-white">{hotel.name}</h3>
                            <span className="text-[10px] text-neutral-500 font-medium uppercase tracking-wider">{hotel.location}</span>
                          </div>
                          <div className="text-right">
                            <span className="text-gold-400 font-serif text-xl font-bold">{formatCurrency(hotel.basePrice)}</span>/night
                          </div>
                        </div>
                        <p className="text-xs text-neutral-400 line-clamp-3">{hotel.description}</p>
                        <div className="flex justify-between items-center border-t border-white/5 pt-4">
                          <span className="text-[10px] uppercase text-gold-500 font-bold">★ {hotel.rating} Rating</span>
                          <Link to={getRoute.hotelDetails(hotel.id)}>
                            <Button variant="gold" size="sm" className="text-[10px] py-2">EXPLORE STAY</Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {currentStays.map((hotel) => (
                  <HotelCard key={hotel.id} hotel={hotel} />
                ))}
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && !isPageLoading && (
              <div className="flex items-center justify-center gap-3 mt-12 text-xs font-semibold select-none">
                <button
                  onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="w-10 h-10 border border-white/5 rounded-xs flex items-center justify-center text-neutral-400 hover:text-gold-400 hover:border-gold-400/20 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <FaChevronLeft size={10} />
                </button>
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => handlePageChange(idx + 1)}
                    className={`w-10 h-10 border rounded-xs font-mono transition-colors cursor-pointer ${
                      currentPage === idx + 1
                        ? "bg-gold-400 border-gold-400 text-black font-bold"
                        : "border-white/5 text-neutral-400 hover:text-gold-400 hover:border-gold-400/20"
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
                <button
                  onClick={() => currentPage < totalPages && handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="w-10 h-10 border border-white/5 rounded-xs flex items-center justify-center text-neutral-400 hover:text-gold-400 hover:border-gold-400/20 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <FaChevronRight size={10} />
                </button>
              </div>
            )}

          </div>

        </div>
      </div>
    </MainLayout>
  );
};

export default HotelsPage;
