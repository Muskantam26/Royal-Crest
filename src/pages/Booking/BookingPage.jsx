import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { FaUser, FaEnvelope, FaPhone, FaCrown, FaCalendarAlt, FaConciergeBell, FaChevronLeft } from "react-icons/fa";
import { setActiveBooking } from "../../features/booking/bookingSlice";
import { formatCurrency, formatDate } from "../../utils/formatters";
import MainLayout from "../../layouts/MainLayout";
import SectionTitle from "../../components/common/SectionTitle";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

// Schema validation
const schema = yup.object().shape({
  firstName: yup.string().min(2, "First Name must be at least 2 characters").required("First Name is required"),
  lastName: yup.string().min(2, "Last Name must be at least 2 characters").required("Last Name is required"),
  email: yup.string().email("Invalid email format").required("Stately email is required"),
  phone: yup.string().min(8, "Phone must be at least 8 digits").required("Phone number is required"),
  specialRequests: yup.string().max(400, "Concierge requests must be under 400 characters"),
});

/**
 * Premium Protected BookingPage checkout form for gathering guest details and calculations.
 */
const BookingPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const activeBooking = useSelector((state) => state.booking.activeBooking);
  const currentUser = useSelector((state) => state.auth.user);

  // Guard redirection if no draft checkout active
  if (!activeBooking) {
    return <Navigate to="/hotels" replace />;
  }

  // Pre-fill form using active Redux User if available
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      firstName: currentUser?.name?.split(" ")[0] || "",
      lastName: currentUser?.name?.split(" ").slice(1).join(" ") || "",
      email: currentUser?.email || "",
      phone: currentUser?.contactNumber || "",
      specialRequests: ""
    }
  });

  const onSubmit = (data) => {
    // Append guest contact details to draft booking
    dispatch(
      setActiveBooking({
        ...activeBooking,
        guestDetails: {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone,
          specialRequests: data.specialRequests,
        },
      })
    );

    // Route to payment stage
    navigate("/payment");
  };

  const calculatedTax = activeBooking.totalPrice * 0.12; // 12% simulated VAT
  const finalPrice = activeBooking.totalPrice + calculatedTax;

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto px-6 pt-12 flex flex-col gap-8">
        
        {/* Back navigation */}
        <button
          onClick={() => navigate(-1)}
          className="text-neutral-400 hover:text-gold-400 transition-colors flex items-center gap-2 text-xs uppercase tracking-widest font-semibold cursor-pointer w-fit"
        >
          <FaChevronLeft size={10} /> Back to Property Details
        </button>

        {/* Section title */}
        <SectionTitle
          title="Concierge Registration"
          subtitle="Sanctuary Reservation Form"
          align="left"
          className="mb-6"
        />

        {/* Form splits */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Left Columns - Inputs */}
          <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-2 flex flex-col gap-8">
            
            {/* Primary Guest Card */}
            <div className="glass-card p-6 md:p-8 rounded-xs border border-white/5 flex flex-col gap-6">
              <h3 className="font-serif text-lg text-white font-medium tracking-wide flex items-center gap-2 pb-3 border-b border-white/5">
                <FaCrown className="text-gold-400" size={14} />
                Primary Guest Registration
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  name="firstName"
                  placeholder="Lord / Lady First Name"
                  error={errors.firstName}
                  icon={FaUser}
                  {...register("firstName")}
                />
                <Input
                  label="Last Name"
                  name="lastName"
                  placeholder="Family Name"
                  error={errors.lastName}
                  icon={FaUser}
                  {...register("lastName")}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Stately Email"
                  name="email"
                  type="email"
                  placeholder="guest@royalcrest.com"
                  error={errors.email}
                  icon={FaEnvelope}
                  {...register("email")}
                />
                <Input
                  label="Contact Number"
                  name="phone"
                  placeholder="+44 20 7946 0958"
                  error={errors.phone}
                  icon={FaPhone}
                  {...register("phone")}
                />
              </div>
            </div>

            {/* Special Concierge requests */}
            <div className="glass-card p-6 md:p-8 rounded-xs border border-white/5 flex flex-col gap-4">
              <h3 className="font-serif text-lg text-white font-medium tracking-wide flex items-center gap-2 pb-3 border-b border-white/5">
                <FaConciergeBell className="text-gold-400" size={14} />
                Concierge Directives & Requests
              </h3>
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-wider text-gold-500 font-semibold font-serif">
                  Bespoke In-Suite Preparations
                </label>
                <textarea
                  placeholder="E.g. airport Rolls-Royce transfers, preferred pillow firmness (soft/feather), rare vintage champagne on ice, specific room temperature presets, dietary restrictions, etc."
                  rows={4}
                  className="w-full p-4 bg-neutral-900/60 border border-white/10 rounded-xs text-xs text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-gold-400 transition-colors custom-scrollbar"
                  {...register("specialRequests")}
                />
                {errors.specialRequests && (
                  <span className="text-xs text-red-400">{errors.specialRequests.message}</span>
                )}
              </div>
            </div>

            <Button type="submit" variant="gold" size="lg" className="font-bold tracking-widest text-xs py-4 shadow-xl">
              PROCEED TO SECURE PAYMENT
            </Button>
          </form>

          {/* Right Columns - Details breakdown */}
          <aside className="flex flex-col gap-6">
            <div className="glass-card border border-gold-400/25 p-6 md:p-8 rounded-xs shadow-2xl relative overflow-hidden flex flex-col gap-6">
              <div className="absolute top-[-30%] left-[-20%] w-[50%] h-[50%] rounded-full bg-gold-400/5 blur-[80px] pointer-events-none" />

              <h3 className="font-serif text-lg text-white font-normal pb-3 border-b border-white/5 tracking-wide text-center">
                Reservation Inclusions
              </h3>

              <div className="flex flex-col gap-4 text-xs">
                <div>
                  <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold block mb-1">Destination Resort</span>
                  <span className="text-white font-serif text-sm font-semibold">{activeBooking.hotelName}</span>
                </div>
                
                <div className="border-t border-white/5 pt-4">
                  <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold block mb-1">Accommodation</span>
                  <span className="text-neutral-200 font-semibold">{activeBooking.roomName}</span>
                </div>

                <div className="border-t border-white/5 pt-4 flex flex-col gap-2">
                  <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold flex items-center gap-1.5"><FaCalendarAlt className="text-gold-400" /> Schedule Details</span>
                  <div className="pl-5 text-[11px] flex flex-col gap-1 text-neutral-400">
                    <div>Check-In: <span className="text-white font-mono">{formatDate(activeBooking.checkIn)}</span></div>
                    <div>Check-Out: <span className="text-white font-mono">{formatDate(activeBooking.checkOut)}</span></div>
                    <div>Nights Count: <span className="text-white font-mono">{activeBooking.nights} nights</span></div>
                    <div>Guests Count: <span className="text-white">{activeBooking.guests} Guests</span></div>
                  </div>
                </div>

                {/* Final Cost aggregations */}
                <div className="border-t border-white/5 pt-4 flex flex-col gap-2.5 text-neutral-400">
                  <div className="flex justify-between">
                    <span>Base Suite Total</span>
                    <span className="text-neutral-200 font-mono">{formatCurrency(activeBooking.totalPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>VAT & Luxury Surcharges (12%)</span>
                    <span className="text-neutral-200 font-mono">{formatCurrency(calculatedTax)}</span>
                  </div>
                  <div className="flex justify-between border-t border-white/5 pt-2.5 text-sm font-semibold">
                    <span className="text-gold-500 uppercase tracking-widest font-serif text-xs">Palace Bill Total</span>
                    <span className="text-gold-400 font-serif text-base font-bold">{formatCurrency(finalPrice)}</span>
                  </div>
                </div>
              </div>

            </div>
          </aside>

        </div>
      </div>
    </MainLayout>
  );
};

export default BookingPage;
