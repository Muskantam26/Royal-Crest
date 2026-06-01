import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { FaStar, FaMapMarkerAlt, FaHeart, FaRegHeart, FaCalendarAlt, FaUserFriends, FaChevronDown, FaCheckCircle, FaCrown } from "react-icons/fa";
import toast from "react-hot-toast";
import { setSelectedHotel, setSelectedRoom } from "../../features/hotels/hotelSlice";
import { toggleWishlist } from "../../features/wishlist/wishlistSlice";
import { setActiveBooking } from "../../features/booking/bookingSlice";
import { HOTELS_DATA } from "../../constants/mockData";
import { formatCurrency, formatDate, calculateNights, getTomorrowDateString, getDayAfterTomorrowDateString } from "../../utils/formatters";
import MainLayout from "../../layouts/MainLayout";
import SectionTitle from "../../components/common/SectionTitle";
import Button from "../../components/common/Button";
import RoomCard from "../../components/cards/RoomCard";
import ReviewCard from "../../components/cards/ReviewCard";

/**
 * Premium luxury HotelDetailsPage showcasing hotel galleries, detailed inclusions, room selectors, and estimations.
 */
const HotelDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redux Wishlist Sync
  const wishlist = useSelector((state) => state.wishlist.items);
  const isWishlisted = wishlist.includes(id);

  // Fetch hotel from mock database
  const hotel = HOTELS_DATA.find((h) => h.id === id);

  // Fallback if hotel not located
  useEffect(() => {
    if (hotel) {
      dispatch(setSelectedHotel(hotel));
    }
  }, [hotel, dispatch]);

  if (!hotel) {
    return (
      <MainLayout>
        <div className="max-w-7xl mx-auto px-6 py-24 text-center flex flex-col items-center gap-6">
          <SectionTitle title="Destination Not Found" subtitle="Sovereign Collection Error" />
          <p className="text-neutral-400 max-w-md">We could not locate this STATELY property. Please return to the Collections menu.</p>
          <Button onClick={() => navigate("/hotels")} variant="gold">RETURN TO DESTINATIONS</Button>
        </div>
      </MainLayout>
    );
  }

  // Interactive Gallery state
  const [activeImage, setActiveImage] = useState(hotel.images[0]);

  // Estimation Card State
  const [checkIn, setCheckIn] = useState(getTomorrowDateString());
  const [checkOut, setCheckOut] = useState(getDayAfterTomorrowDateString());
  const [guests, setGuests] = useState(2);
  const [chosenRoomId, setChosenRoomId] = useState("");

  const selectedRoomDetails = hotel.rooms.find((r) => r.id === chosenRoomId);
  const nightsCount = calculateNights(checkIn, checkOut);
  const estimatedTotal = selectedRoomDetails ? selectedRoomDetails.price * nightsCount : 0;

  const handleWishlistToggle = () => {
    dispatch(toggleWishlist(hotel.id));
    toast.success(isWishlisted ? "Removed from your Stately Wishlist." : "Added to your Stately Wishlist.", {
      className: "toast-luxury"
    });
  };

  const handleEstimationSubmit = (e) => {
    e.preventDefault();
    if (!chosenRoomId) {
      toast.error("Please select a master suite to calculate reservation details.");
      return;
    }

    dispatch(setSelectedRoom(selectedRoomDetails));
    dispatch(
      setActiveBooking({
        hotelId: hotel.id,
        hotelName: hotel.name,
        location: hotel.location,
        roomId: selectedRoomDetails.id,
        roomName: selectedRoomDetails.name,
        checkIn,
        checkOut,
        guests,
        nights: nightsCount,
        pricePerNight: selectedRoomDetails.price,
        totalPrice: estimatedTotal,
      })
    );

    navigate("/booking");
  };

  return (
    <MainLayout>
      
      {/* 1. Header Banner & Gallery */}
      <section className="max-w-7xl mx-auto px-6 pt-12 flex flex-col gap-6">
        
        {/* Title details */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 border-b border-white/5 pb-6">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-xs text-gold-400 font-semibold uppercase tracking-[0.25em]">
              <FaCrown /> Sovereign Property
            </div>
            <h1 className="font-serif text-3xl md:text-5xl text-white font-normal tracking-wide">
              {hotel.name}
            </h1>
            <div className="flex flex-wrap gap-6 text-xs text-neutral-400 mt-1">
              <span className="flex items-center gap-1.5"><FaMapMarkerAlt className="text-gold-400" /> {hotel.location}</span>
              <span className="flex items-center gap-1"><FaStar className="text-gold-400" /> {hotel.rating} Class ({hotel.reviewsCount} reviews)</span>
            </div>
          </div>

          {/* Wishlist toggle & Actions */}
          <div className="flex gap-3">
            <button
              onClick={handleWishlistToggle}
              className="px-6 py-3 border border-white/10 hover:border-gold-400/30 bg-neutral-900/60 text-gold-400 hover:text-white rounded-xs text-xs uppercase tracking-widest font-bold flex items-center gap-2 transition-all duration-300 cursor-pointer select-none"
            >
              {isWishlisted ? <FaHeart className="text-gold-400" /> : <FaRegHeart />}
              <span>{isWishlisted ? "WISHLISTED" : "SAVE RESORT"}</span>
            </button>
            <a href="#suites-section" className="hidden sm:block">
              <Button variant="gold" size="md" className="text-xs font-bold tracking-widest py-3 px-6">
                SELECT SUITE
              </Button>
            </a>
          </div>
        </div>

        {/* Dynamic Image Gallery layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[50vh] md:h-[60vh] shrink-0">
          {/* Active Large Display Panel */}
          <div className="lg:col-span-3 h-full overflow-hidden rounded-xs border border-white/5 relative">
            <img src={activeImage} className="w-full h-full object-cover" alt="Active display representation" />
            <div className="absolute inset-0 bg-neutral-950/20 pointer-events-none" />
          </div>
          {/* Thumbnails list */}
          <div className="hidden lg:flex flex-col gap-4 h-full overflow-y-auto custom-scrollbar pr-1">
            {hotel.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img)}
                className={`aspect-video rounded-xs overflow-hidden border transition-all duration-300 relative shrink-0 cursor-pointer ${
                  activeImage === img ? "border-gold-400 ring-1 ring-gold-400" : "border-white/5 hover:border-gold-400/30"
                }`}
              >
                <img src={img} className="w-full h-full object-cover" alt="thumbnail" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Main details area */}
      <section className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12 items-start">
        
        {/* Left Column: Description, Inclusions, Suites */}
        <div className="flex-1 flex flex-col gap-12">
          
          {/* Property Description */}
          <div className="glass-card p-6 md:p-8 rounded-xs border border-white/5 flex flex-col gap-4">
            <h3 className="font-serif text-xl text-white font-medium tracking-wide">
              The Sanctuary Heritage
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed font-sans font-light">
              {hotel.description}
            </p>
          </div>

          {/* Stately Amenities List */}
          <div className="glass-card p-6 md:p-8 rounded-xs border border-white/5 flex flex-col gap-6">
            <h3 className="font-serif text-xl text-white font-medium tracking-wide">
              Bespoke Sanctuary Amenities
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {hotel.amenities.map((amenity, idx) => (
                <div key={idx} className="flex items-center gap-3 text-xs text-neutral-300">
                  <FaCheckCircle className="text-gold-400 shrink-0" size={14} />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Master Suites list */}
          <div id="suites-section" className="flex flex-col gap-6 scroll-mt-24">
            <h3 className="font-serif text-2xl text-white font-medium tracking-wide pb-2 border-b border-white/5">
              Available Master Suites
            </h3>
            <div className="flex flex-col gap-8">
              {hotel.rooms.map((room) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  hotelId={hotel.id}
                  hotelName={hotel.name}
                  location={hotel.location}
                />
              ))}
            </div>
          </div>

          {/* Customer Reviews showcase */}
          <div className="flex flex-col gap-6">
            <h3 className="font-serif text-2xl text-white font-medium tracking-wide pb-2 border-b border-white/5">
              Customer Testimonials
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {hotel.reviews.map((rev) => (
                <ReviewCard key={rev.id} review={rev} />
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Sticky Estimator checkouts */}
        <aside className="w-full lg:w-96 shrink-0 lg:sticky lg:top-24 z-20">
          <div className="glass-card border border-gold-400/25 p-6 md:p-8 rounded-xs shadow-2xl relative overflow-hidden">
            <div className="absolute top-[-30%] left-[-20%] w-[50%] h-[50%] rounded-full bg-gold-400/5 blur-[80px] pointer-events-none" />
            
            <div className="text-center border-b border-white/5 pb-4 mb-6">
              <span className="text-[9px] uppercase tracking-widest text-gold-500 font-bold block mb-1">
                Sanctuary Booking Concierge
              </span>
              <h3 className="font-serif text-lg text-white font-normal">
                Stay Calculator
              </h3>
            </div>

            <form onSubmit={handleEstimationSubmit} className="flex flex-col gap-4">
              
              {/* Suite Dropdown */}
              <div className="flex flex-col gap-1.5 w-full">
                <label className="text-xs uppercase tracking-wider text-gold-500 font-semibold font-serif">
                  Select Master Suite
                </label>
                <div className="relative flex items-center">
                  <select
                    value={chosenRoomId}
                    onChange={(e) => setChosenRoomId(e.target.value)}
                    required
                    className="w-full py-3 pl-4 pr-10 bg-neutral-900/60 border border-white/10 rounded-xs text-xs text-neutral-200 focus:outline-none focus:border-gold-400 appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-neutral-950 text-neutral-500">Choose accommodation...</option>
                    {hotel.rooms.map((r) => (
                      <option key={r.id} value={r.id} className="bg-neutral-950 text-neutral-200">
                        {r.name} ({formatCurrency(r.price)}/n)
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 text-gold-500 select-none pointer-events-none">
                    <FaChevronDown size={12} />
                  </div>
                </div>
              </div>

              {/* CheckIn Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-wider text-gold-500 font-semibold font-serif">
                  Check-in Date
                </label>
                <input
                  type="date"
                  min={getTomorrowDateString()}
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  required
                  className="w-full py-3 px-4 bg-neutral-900/60 border border-white/10 rounded-xs text-xs text-neutral-200 focus:outline-none focus:border-gold-400 cursor-pointer"
                />
              </div>

              {/* CheckOut Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-wider text-gold-500 font-semibold font-serif">
                  Check-out Date
                </label>
                <input
                  type="date"
                  min={checkIn || getTomorrowDateString()}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  required
                  className="w-full py-3 px-4 bg-neutral-900/60 border border-white/10 rounded-xs text-xs text-neutral-200 focus:outline-none focus:border-gold-400 cursor-pointer"
                />
              </div>

              {/* Guests Count */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs uppercase tracking-wider text-gold-500 font-semibold font-serif">
                  Guests Count
                </label>
                <div className="relative flex items-center">
                  <select
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value))}
                    className="w-full py-3 pl-4 pr-10 bg-neutral-900/60 border border-white/10 rounded-xs text-xs text-neutral-200 focus:outline-none focus:border-gold-400 appearance-none cursor-pointer"
                  >
                    <option value="1">1 Adult</option>
                    <option value="2">2 Adults</option>
                    <option value="3">3 Adults</option>
                    <option value="4">4+ Adults</option>
                  </select>
                  <div className="absolute right-4 text-gold-500 select-none pointer-events-none">
                    <FaChevronDown size={12} />
                  </div>
                </div>
              </div>

              {/* Estimation output logs */}
              {selectedRoomDetails && (
                <div className="mt-4 border-t border-white/5 pt-4 flex flex-col gap-2.5 text-xs text-neutral-400">
                  <div className="flex justify-between">
                    <span>Pricing Tier</span>
                    <span className="text-neutral-200 font-mono">{formatCurrency(selectedRoomDetails.price)}/night</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Nights Count</span>
                    <span className="text-neutral-200 font-mono">{nightsCount} nights</span>
                  </div>
                  <div className="flex justify-between border-t border-white/5 pt-2.5 text-sm font-semibold">
                    <span className="text-gold-500 uppercase tracking-widest font-serif text-xs">Estimated Cost</span>
                    <span className="text-gold-400 font-serif text-base font-bold">{formatCurrency(estimatedTotal)}</span>
                  </div>
                </div>
              )}

              <Button type="submit" variant="gold" fullWidth className="mt-4 font-bold tracking-widest text-xs py-3.5 shadow-lg">
                INITIATE CHECKOUT
              </Button>
            </form>
          </div>
        </aside>

      </section>

    </MainLayout>
  );
};

export default HotelDetailsPage;
