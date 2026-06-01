import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { FaUserFriends, FaBed, FaRulerCombined, FaCheckCircle } from "react-icons/fa";
import { setSelectedRoom } from "../../features/hotels/hotelSlice";
import { setActiveBooking } from "../../features/booking/bookingSlice";
import { formatCurrency, getTomorrowDateString, getDayAfterTomorrowDateString } from "../../utils/formatters";
import Button from "../common/Button";

/**
 * Reusable luxury RoomCard for displaying specific room details, amenities, capacities, and booking CTAs.
 */
const RoomCard = ({ room, hotelId, hotelName, location }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleBookNow = () => {
    // Select this room
    dispatch(setSelectedRoom(room));
    
    // Auto-initialize a 1-night draft booking for check-out flow convenience
    const checkIn = getTomorrowDateString();
    const checkOut = getDayAfterTomorrowDateString();
    
    dispatch(
      setActiveBooking({
        hotelId,
        hotelName,
        location,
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
    
    // Route to Booking/Checkout Page
    navigate("/booking");
  };

  const handleViewDetails = () => {
    dispatch(setSelectedRoom(room));
    navigate(`/hotels/${hotelId}/rooms/${room.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card flex flex-col md:flex-row overflow-hidden border border-white/5 rounded-xs hover:border-gold-400/20 transition-all duration-300"
    >
      {/* Room Image - Left Side */}
      <div className="w-full md:w-2/5 h-64 md:h-auto relative overflow-hidden shrink-0">
        <img
          src={room.images[0]}
          alt={room.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neutral-950/20 to-neutral-950/70 hidden md:block" />
      </div>

      {/* Room Specifications - Right Side */}
      <div className="p-6 md:p-8 flex-1 flex flex-col justify-between gap-6">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
          <div className="flex-1 flex flex-col gap-2">
            <h3 className="font-serif text-xl md:text-2xl text-white font-normal tracking-wide">
              {room.name}
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed max-w-xl">
              {room.description}
            </p>
          </div>
          
          <div className="text-left md:text-right shrink-0">
            <div className="text-gold-400 font-serif text-2xl font-semibold">
              {formatCurrency(room.price)}
            </div>
            <div className="text-neutral-500 text-[10px] uppercase tracking-widest mt-1">
              per night / ex. taxes
            </div>
          </div>
        </div>

        {/* Technical metrics */}
        <div className="grid grid-cols-3 gap-4 border-t border-b border-white/5 py-4 text-xs text-neutral-300">
          <div className="flex items-center gap-2">
            <FaUserFriends className="text-gold-400" />
            <span>Up to {room.capacity} Guests</span>
          </div>
          <div className="flex items-center gap-2">
            <FaBed className="text-gold-400" />
            <span>{room.bedType}</span>
          </div>
          <div className="flex items-center gap-2">
            <FaRulerCombined className="text-gold-400" />
            <span>{room.size} Space</span>
          </div>
        </div>

        {/* Luxury Room Amenities */}
        <div>
          <h4 className="text-[10px] uppercase tracking-widest text-gold-500 font-bold mb-3">
            In-Room Inclusions:
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
            {room.amenities.slice(0, 6).map((amenity, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs text-neutral-400">
                <FaCheckCircle className="text-gold-400/60 shrink-0" size={10} />
                <span>{amenity}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Buttons Action */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Button onClick={handleViewDetails} variant="outline" size="sm" className="sm:flex-1 text-xs font-bold tracking-widest py-2.5">
            VIEW DETAILS
          </Button>
          <Button onClick={handleBookNow} variant="gold" size="sm" className="sm:flex-1 text-xs font-bold tracking-widest py-2.5">
            BOOK SUITE
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default RoomCard;
