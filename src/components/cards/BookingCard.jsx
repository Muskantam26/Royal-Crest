import React from "react";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { FaCalendarAlt, FaReceipt, FaTimesCircle, FaMapMarkerAlt, FaHotel } from "react-icons/fa";
import { cancelBooking } from "../../features/booking/bookingSlice";
import { formatCurrency, formatDate } from "../../utils/formatters";
import Button from "../common/Button";

/**
 * Reusable luxury BookingCard to show reservation records, receipts, and cancellation options.
 */
const BookingCard = ({ booking }) => {
  const dispatch = useDispatch();

  const handleCancel = () => {
    if (window.confirm("Are you sure you want to cancel this reservation at " + booking.hotelName + "?")) {
      dispatch(cancelBooking(booking.id));
    }
  };

  const statusStyles = {
    active: "bg-emerald-950/50 border-emerald-500/30 text-emerald-400",
    completed: "bg-neutral-900 border-white/5 text-neutral-400",
    cancelled: "bg-red-950/40 border-red-900/20 text-red-400",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card p-6 md:p-8 rounded-xs border border-white/5 flex flex-col md:flex-row justify-between gap-6 hover:border-gold-400/10 transition-all duration-300"
    >
      {/* Booking core details */}
      <div className="flex-1 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-gold-400 tracking-widest uppercase">
            REF: {booking.id}
          </span>
          <span
            className={`text-[9px] uppercase tracking-widest px-2.5 py-1 font-semibold rounded-xs border ${
              statusStyles[booking.status]
            }`}
          >
            {booking.status}
          </span>
        </div>

        <div>
          <h3 className="font-serif text-xl text-white font-medium flex items-center gap-2 tracking-wide mb-1">
            <FaHotel className="text-gold-400/70" size={16} />
            {booking.hotelName}
          </h3>
          <p className="text-xs text-neutral-400 flex items-center gap-1.5 pl-6">
            <FaMapMarkerAlt className="text-gold-400/50" />
            {booking.location}
          </p>
        </div>

        <div className="pl-6 border-l border-white/10 flex flex-col gap-2 mt-2">
          <h4 className="text-sm text-neutral-200 font-semibold">
            {booking.roomName}
          </h4>
          <div className="flex flex-wrap gap-6 text-xs text-neutral-400 mt-1">
            <div className="flex items-center gap-2">
              <FaCalendarAlt className="text-gold-400/60" />
              <span>
                {formatDate(booking.checkIn)} – {formatDate(booking.checkOut)}
              </span>
            </div>
            <div>
              Guests: <span className="text-white">{booking.guests}</span>
            </div>
            <div>
              Nights: <span className="text-white">{booking.nights}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing summary & actions */}
      <div className="flex flex-col md:items-end justify-between gap-4 md:border-l md:border-white/5 md:pl-8 shrink-0 min-w-[200px]">
        <div className="md:text-right">
          <div className="text-[10px] uppercase tracking-widest text-neutral-500 mb-1">
            TOTAL AMOUNT PAID
          </div>
          <div className="text-gold-400 font-serif text-2xl font-semibold">
            {formatCurrency(booking.totalPrice)}
          </div>
          <div className="text-[10px] text-neutral-500 mt-0.5">
            via {booking.paymentMethod}
          </div>
        </div>

        {/* Action Toggles */}
        <div className="flex gap-3 w-full md:w-auto">
          {booking.status === "active" && (
            <Button
              onClick={handleCancel}
              variant="outline"
              size="sm"
              className="flex-1 text-[10px] font-bold tracking-widest py-2 border-red-500/30 text-red-400 hover:bg-red-950/20 active:bg-red-950/40"
            >
              <FaTimesCircle className="mr-1.5" /> CANCEL STAY
            </Button>
          )}
          <Button
            onClick={() => alert("Downloading digital invoice receipt " + booking.id + "...")}
            variant="glass"
            size="sm"
            className="flex-1 text-[10px] font-bold tracking-widest py-2"
          >
            <FaReceipt className="mr-1.5 text-gold-400" /> RECEIPT
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default BookingCard;
