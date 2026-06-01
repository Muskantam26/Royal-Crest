import React, { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { FaUserFriends, FaBed, FaRulerCombined, FaCheckCircle, FaArrowLeft, FaCrown, FaCalendarAlt } from "react-icons/fa";
import { setSelectedRoom } from "../../features/hotels/hotelSlice";
import { setActiveBooking } from "../../features/booking/bookingSlice";
import { HOTELS_DATA } from "../../constants/mockData";
import { formatCurrency, formatDate, getTomorrowDateString, getDayAfterTomorrowDateString } from "../../utils/formatters";
import MainLayout from "../../layouts/MainLayout";
import SectionTitle from "../../components/common/SectionTitle";
import Button from "../../components/common/Button";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

/**
 * Premium RoomDetailsPage featuring responsive sliders, specifications tables, and direct checkout routes.
 */
const RoomDetailsPage = () => {
  const { hotelId, roomId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const hotel = HOTELS_DATA.find((h) => h.id === hotelId);
  const room = hotel?.rooms.find((r) => r.id === roomId);

  useEffect(() => {
    if (room) {
      dispatch(setSelectedRoom(room));
    }
  }, [room, dispatch]);

  if (!hotel || !room) {
    return (
      <MainLayout>
        <div className="max-w-7xl mx-auto px-6 py-24 text-center flex flex-col items-center gap-6">
          <SectionTitle title="Suite Not Found" subtitle="Sovereign Collection Error" />
          <p className="text-neutral-400 max-w-md">We could not locate this STATELY accommodation. Please return to the hotel details.</p>
          <Button onClick={() => navigate(`/hotels/${hotelId || ""}`)} variant="gold">RETURN TO HOTEL</Button>
        </div>
      </MainLayout>
    );
  }

  const handleInstantBook = () => {
    const checkIn = getTomorrowDateString();
    const checkOut = getDayAfterTomorrowDateString();

    dispatch(
      setActiveBooking({
        hotelId: hotel.id,
        hotelName: hotel.name,
        location: hotel.location,
        roomId: room.id,
        roomName: room.name,
        checkIn,
        checkOut,
        guests: room.capacity,
        nights: 1,
        pricePerNight: room.price,
        totalPrice: room.price,
      })
    );

    navigate("/booking");
  };

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto px-6 pt-12 flex flex-col gap-8">
        
        {/* Back Link */}
        <Link
          to={`/hotels/${hotelId}`}
          className="text-neutral-400 hover:text-gold-400 transition-colors flex items-center gap-2 text-xs uppercase tracking-widest font-semibold"
        >
          <FaArrowLeft size={10} /> Back to Property Details
        </Link>

        {/* Dynamic Image Carousel Slider */}
        <div className="rounded-xs overflow-hidden border border-white/5 shadow-2xl relative h-[450px]">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            autoplay={{ delay: 6000 }}
            pagination={{ clickable: true }}
            navigation={true}
            className="w-full h-full"
          >
            {room.images.map((img, idx) => (
              <SwiperSlide key={idx}>
                <img src={img} className="w-full h-full object-cover" alt={`${room.name} slider`} />
              </SwiperSlide>
            ))}
          </Swiper>
          {/* Sovereign overlay */}
          <div className="absolute top-4 left-4 z-10 bg-neutral-950/80 backdrop-blur-md border border-gold-400/20 px-3 py-1.5 text-[9px] uppercase tracking-widest text-gold-400">
            {hotel.name}
          </div>
        </div>

        {/* Split Grid Info Panels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start mt-4">
          
          {/* Left Columns - Details, Amenities */}
          <div className="md:col-span-2 flex flex-col gap-8">
            
            {/* Header info */}
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-semibold flex items-center gap-1">
                <FaCrown /> Signature Sovereign Suite
              </span>
              <h1 className="font-serif text-3xl md:text-4xl text-white font-normal leading-tight">
                {room.name}
              </h1>
            </div>

            {/* Room Description */}
            <div className="glass-card p-6 md:p-8 rounded-xs border border-white/5">
              <h3 className="font-serif text-lg text-white font-medium tracking-wide mb-3">
                Accommodation Description
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed font-light font-sans">
                {room.description}
              </p>
            </div>

            {/* Inclusions Checkbox Grid */}
            <div className="glass-card p-6 md:p-8 rounded-xs border border-white/5">
              <h3 className="font-serif text-lg text-white font-medium tracking-wide mb-4">
                Bespoke Inclusions
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {room.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs text-neutral-300">
                    <FaCheckCircle className="text-gold-400 shrink-0" size={14} />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column - Booking Specifications card */}
          <aside className="flex flex-col gap-6">
            
            {/* Specs card */}
            <div className="glass-card p-6 md:p-8 border border-white/5 rounded-xs flex flex-col gap-6 shadow-xl">
              <h3 className="font-serif text-lg text-white font-medium tracking-wide pb-2 border-b border-white/5">
                Suite Specifications
              </h3>
              <div className="flex flex-col gap-4 text-xs text-neutral-300">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-neutral-500"><FaUserFriends className="text-gold-400" /> Max Occupancy</span>
                  <span className="font-semibold text-neutral-200">Up to {room.capacity} Guests</span>
                </div>
                <div className="flex items-center justify-between border-t border-white/5 pt-4">
                  <span className="flex items-center gap-2 text-neutral-500"><FaBed className="text-gold-400" /> Bed Dimensions</span>
                  <span className="font-semibold text-neutral-200">{room.bedType}</span>
                </div>
                <div className="flex items-center justify-between border-t border-white/5 pt-4">
                  <span className="flex items-center gap-2 text-neutral-500"><FaRulerCombined className="text-gold-400" /> Suite Dimension</span>
                  <span className="font-semibold text-neutral-200">{room.size} Space</span>
                </div>
              </div>
            </div>

            {/* Instant checkout Estimation card */}
            <div className="glass-card border border-gold-400/25 p-6 md:p-8 rounded-xs shadow-2xl relative overflow-hidden flex flex-col gap-6">
              <div className="absolute top-[-30%] left-[-20%] w-[50%] h-[50%] rounded-full bg-gold-400/5 blur-[80px] pointer-events-none" />
              
              <div className="text-center">
                <span className="text-[9px] uppercase tracking-widest text-gold-500 font-bold block mb-1">
                  Pricing Tier
                </span>
                <div className="text-gold-400 font-serif text-3xl font-bold flex items-center justify-center gap-1.5">
                  {formatCurrency(room.price)}
                  <span className="text-neutral-500 text-xs font-sans tracking-normal font-normal">/night</span>
                </div>
              </div>

              <div className="border-t border-white/5 pt-4 flex flex-col gap-3.5 text-xs text-neutral-400">
                <div className="flex items-center gap-2 text-neutral-300">
                  <FaCalendarAlt className="text-gold-400" />
                  <span>Immediate Booking Schedule:</span>
                </div>
                <div className="pl-6 text-[11px] flex flex-col gap-1.5">
                  <div>Check-In: <span className="text-white font-mono">{formatDate(getTomorrowDateString())}</span></div>
                  <div>Check-Out: <span className="text-white font-mono">{formatDate(getDayAfterTomorrowDateString())}</span></div>
                  <div>Nights Count: <span className="text-white font-mono">1 Night</span></div>
                </div>
              </div>

              <Button onClick={handleInstantBook} variant="gold" fullWidth className="font-bold tracking-widest text-xs py-3.5 mt-2">
                RESERVE IMMEDIATELY
              </Button>
            </div>

          </aside>

        </div>

      </div>
    </MainLayout>
  );
};

export default RoomDetailsPage;
