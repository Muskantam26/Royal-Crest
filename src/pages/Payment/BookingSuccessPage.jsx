import React from "react";
import { useLocation, useNavigate, Navigate } from "react-router-dom";
import { FaCheckCircle, FaCrown, FaCalendarAlt, FaReceipt, FaHome } from "react-icons/fa";
import { formatCurrency, formatDate } from "../../utils/formatters";
import MainLayout from "../../layouts/MainLayout";
import SectionTitle from "../../components/common/SectionTitle";
import Button from "../../components/common/Button";

/**
 * Premium Protected BookingSuccessPage presenting the digital checkout receipt.
 */
const BookingSuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const booking = location.state?.booking;

  // Safeguard redirects
  if (!booking) {
    return <Navigate to="/hotels" replace />;
  }

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto px-6 pt-16 text-center flex flex-col items-center gap-8">
        
        {/* Animated Sovereign Tick Ring */}
        <div className="w-20 h-20 rounded-full bg-neutral-900 border border-gold-400/30 flex items-center justify-center text-gold-400 shadow-2xl relative">
          <FaCheckCircle size={36} className="animate-pulse" />
          <div className="absolute inset-0 rounded-full border border-gold-400/5 animate-ping" />
        </div>

        {/* Confirmation Headings */}
        <div className="flex flex-col gap-2.5">
          <span className="text-[10px] uppercase tracking-[0.3em] text-gold-500 font-bold block">
            escrow settlement certified
          </span>
          <h1 className="font-serif text-3xl md:text-4xl text-white font-normal tracking-wide">
            Reservation Confirmed
          </h1>
          <p className="text-xs text-neutral-400 max-w-md mx-auto leading-relaxed mt-1">
            Welcome to the inner circle. Your stately sanctuary is fully registered, and we have dispatched a welcome parchment detailing your butler preparations.
          </p>
        </div>

        {/* Receipt Panel */}
        <div className="w-full glass-card border border-gold-400/25 p-8 rounded-xs text-left flex flex-col gap-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-[-30%] left-[-20%] w-[50%] h-[50%] rounded-full bg-gold-400/5 blur-[80px] pointer-events-none" />

          {/* Reference row */}
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <div>
              <span className="text-[9px] text-neutral-500 uppercase tracking-widest block font-bold mb-0.5">REFERENCE ID</span>
              <span className="font-mono text-gold-400 tracking-wider text-sm font-semibold">{booking.id}</span>
            </div>
            <div className="text-right">
              <span className="text-[9px] text-neutral-500 uppercase tracking-widest block font-bold mb-0.5">TRANSACTION DATE</span>
              <span className="text-neutral-300 font-mono text-xs">{formatDate(booking.bookingDate)}</span>
            </div>
          </div>

          {/* Property details */}
          <div className="flex flex-col gap-4 text-xs">
            
            <div>
              <span className="text-[9px] text-neutral-500 uppercase tracking-widest font-bold block mb-1">Destination Resort</span>
              <span className="text-white font-serif text-base font-medium">{booking.hotelName}</span>
              <span className="text-[11px] text-neutral-500 block mt-0.5">{booking.location}</span>
            </div>

            <div className="border-t border-white/5 pt-4">
              <span className="text-[9px] text-neutral-500 uppercase tracking-widest font-bold block mb-1">Accommodation</span>
              <span className="text-neutral-200 font-semibold">{booking.roomName}</span>
            </div>

            <div className="border-t border-white/5 pt-4">
              <span className="text-[9px] text-neutral-500 uppercase tracking-widest font-bold block mb-1">Schedule & Guests</span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-neutral-300 mt-2 font-medium">
                <div className="flex items-center gap-1.5"><FaCalendarAlt className="text-gold-400" /> {formatDate(booking.checkIn)} – {formatDate(booking.checkOut)}</div>
                <div>Nights Count: <span className="text-white font-mono">{booking.nights} nights</span></div>
                <div>Guests Count: <span className="text-white font-mono">{booking.guests} Guests</span></div>
              </div>
            </div>

            {/* Total Paid */}
            <div className="border-t border-white/5 pt-4 flex justify-between items-center">
              <div>
                <span className="text-[9px] text-neutral-500 uppercase tracking-widest font-bold block">Palace Bill Settle Total</span>
                <span className="text-[10px] text-neutral-500">Settled via {booking.paymentMethod}</span>
              </div>
              <span className="text-gold-400 font-serif text-2xl font-bold">{formatCurrency(booking.totalPrice)}</span>
            </div>

          </div>

        </div>

        {/* Buttons Action */}
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center mt-4">
          <Button
            onClick={() => navigate("/")}
            variant="outline"
            size="md"
            className="sm:w-56 text-xs font-bold tracking-widest py-3"
          >
            <FaHome className="mr-1.5" /> RETURN TO SANCTUARY
          </Button>
          <Button
            onClick={() => navigate("/bookings")}
            variant="gold"
            size="md"
            className="sm:w-56 text-xs font-bold tracking-widest py-3"
          >
            <FaReceipt className="mr-1.5" /> VIEW MY BOOKINGS
          </Button>
        </div>

      </div>
    </MainLayout>
  );
};

export default BookingSuccessPage;
