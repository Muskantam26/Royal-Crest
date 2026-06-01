import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Navigate } from "react-router-dom";
import { FaQrcode, FaApple, FaGoogle, FaLock, FaShieldAlt, FaChevronLeft, FaCrown, FaRegCreditCard, FaPaypal } from "react-icons/fa";
import toast from "react-hot-toast";
import { paymentStart, paymentSuccess, paymentFailure } from "../../features/payment/paymentSlice";
import { addBooking, clearActiveBooking } from "../../features/booking/bookingSlice";
import { formatCurrency } from "../../utils/formatters";
import { ROUTES } from "../../constants/routes";
import MainLayout from "../../layouts/MainLayout";
import SectionTitle from "../../components/common/SectionTitle";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

/**
 * Premium Protected PaymentPage containing credit-card structures, UPI inputs, and quick-wallet portals.
 */
const PaymentPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const activeBooking = useSelector((state) => state.booking.activeBooking);
  const paymentState = useSelector((state) => state.payment);

  // Safeguard redirects
  if (!activeBooking || !activeBooking.guestDetails) {
    return <Navigate to={ROUTES.HOTELS} replace />;
  }

  // Interactive local tabs state
  const [activeTab, setActiveTab] = useState("card"); // 'card' | 'upi' | 'wallet'
  
  // Card Inputs Local State
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [upiId, setUpiId] = useState("");

  const baseTax = activeBooking.totalPrice * 0.12;
  const finalPrice = activeBooking.totalPrice + baseTax;

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    
    // Simple basic validators based on tabs
    if (activeTab === "card") {
      if (!cardName || cardNumber.length < 16 || !cardExpiry || cardCvv.length < 3) {
        toast.error("Please provide valid card details.");
        return;
      }
    } else if (activeTab === "upi") {
      if (!upiId.includes("@")) {
        toast.error("Please provide a valid stately UPI ID.");
        return;
      }
    }

    dispatch(paymentStart());

    // Latency simulator (1.8 seconds)
    setTimeout(() => {
      try {
        const referenceId = `BK-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(10 + Math.random() * 89)}`;
        const paymentMethodLabel = activeTab === "card" 
          ? `Visa ending in ${cardNumber.slice(-4) || "4242"}` 
          : activeTab === "upi" 
            ? `UPI ID: ${upiId}` 
            : "Digital Wallet Payment";

        const newBookingRecord = {
          id: referenceId,
          hotelId: activeBooking.hotelId,
          hotelName: activeBooking.hotelName,
          location: activeBooking.location,
          roomId: activeBooking.roomId,
          roomName: activeBooking.roomName,
          checkIn: activeBooking.checkIn,
          checkOut: activeBooking.checkOut,
          guests: activeBooking.guests,
          nights: activeBooking.nights,
          pricePerNight: activeBooking.pricePerNight,
          totalPrice: finalPrice,
          status: "active",
          paymentMethod: paymentMethodLabel,
          bookingDate: new Date().toISOString().split("T")[0],
          guestDetails: activeBooking.guestDetails,
        };

        // 1. Dispatch Payment success
        dispatch(paymentSuccess({ referenceId, finalPrice, paymentMethod: paymentMethodLabel }));
        
        // 2. Register booking inside user records
        dispatch(addBooking(newBookingRecord));
        
        // 3. Clear draft checkout state
        dispatch(clearActiveBooking());

        toast.success("Transaction verified. Stay reserved successfully.", {
          className: "toast-luxury"
        });

        // 4. Redirect to victory receipts
        navigate(ROUTES.BOOKING_SUCCESS, { state: { booking: newBookingRecord } });
      } catch (err) {
        dispatch(paymentFailure(err.message));
        toast.error("Transaction refused by issuer. Please try again.");
      }
    }, 1800);
  };

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto px-6 pt-12 flex flex-col gap-8">
        
        {/* Back navigation */}
        <button
          onClick={() => navigate(-1)}
          className="text-neutral-400 hover:text-gold-400 transition-colors flex items-center gap-2 text-xs uppercase tracking-widest font-semibold cursor-pointer w-fit"
        >
          <FaChevronLeft size={10} /> Back to Guest Details
        </button>

        {/* Title */}
        <SectionTitle
          title="Secure Sanctuary Checkout"
          subtitle="Palace Bills Settlement"
          align="left"
          className="mb-6"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Left Column: Form Methods */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            
            {/* Tab switchers */}
            <div className="glass-card p-2 rounded-xs border border-white/5 flex gap-2">
              {[
                { id: "card", label: "Credit/Debit", icon: FaRegCreditCard },
                { id: "upi", label: "UPI/QR Code", icon: FaQrcode },
                { id: "wallet", label: "Digital Wallets", icon: FaPaypal }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-3 px-4 rounded-xs text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-gold-400 text-black font-bold"
                      : "text-neutral-400 hover:text-white hover:bg-neutral-900/40"
                  }`}
                >
                  <tab.icon size={12} />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Core checkout containers */}
            <div className="glass-card p-6 md:p-8 border border-white/5 rounded-xs">
              
              <form onSubmit={handlePaymentSubmit} className="flex flex-col gap-6">
                
                {activeTab === "card" && (
                  <div className="flex flex-col gap-4">
                    <h3 className="font-serif text-sm uppercase tracking-widest text-gold-500 font-bold border-b border-white/5 pb-2 mb-2">
                      Card Details
                    </h3>
                    <Input
                      label="Cardholder Full Name"
                      name="cardName"
                      placeholder="Lord / Lady Name"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      required
                      icon={FaCrown}
                    />
                    <Input
                      label="Card Number"
                      name="cardNumber"
                      placeholder="4111 2222 3333 4444"
                      maxLength={19}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, ""))}
                      required
                      icon={FaRegCreditCard}
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        label="Expiry Date"
                        name="cardExpiry"
                        placeholder="MM/YY"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        required
                      />
                      <Input
                        label="CVV / Code"
                        name="cardCvv"
                        placeholder="•••"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ""))}
                        required
                      />
                    </div>
                  </div>
                )}

                {activeTab === "upi" && (
                  <div className="flex flex-col gap-4">
                    <h3 className="font-serif text-sm uppercase tracking-widest text-gold-500 font-bold border-b border-white/5 pb-2 mb-2">
                      Instant UPI Checkout
                    </h3>
                    <Input
                      label="Virtual Payment Address (VPA)"
                      name="upiId"
                      placeholder="username@bank"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      required
                      icon={FaCrown}
                    />
                    <div className="p-4 bg-neutral-900/60 border border-white/5 rounded-xs flex flex-col items-center gap-4 text-center">
                      <span className="text-[10px] text-neutral-500 tracking-wider font-semibold">OR SETTLE BY CONCIERGE QR CODE</span>
                      <div className="w-40 h-40 bg-white p-2 rounded-xs flex items-center justify-center border-2 border-gold-400 relative">
                        {/* A nice mock QR Code represented visually */}
                        <div className="w-full h-full bg-neutral-900 border-4 border-neutral-950 flex flex-col items-center justify-center gap-1.5 text-gold-400 select-none">
                          <FaLock size={20} />
                          <span className="text-[7px] uppercase tracking-widest font-bold">SECURE QR CODE</span>
                        </div>
                      </div>
                      <p className="text-[10px] text-neutral-500 leading-relaxed max-w-xs">Scan using your stately banking app to authorize direct escrow settlements instantly.</p>
                    </div>
                  </div>
                )}

                {activeTab === "wallet" && (
                  <div className="flex flex-col gap-4">
                    <h3 className="font-serif text-sm uppercase tracking-widest text-gold-500 font-bold border-b border-white/5 pb-2 mb-2 text-center">
                      Quick Sovereign Express Checkout
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => alert("Initiating Apple Pay transaction authorizations...")}
                        className="py-4 px-6 bg-black border border-white/10 text-white rounded-xs text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-neutral-900 transition-colors cursor-pointer"
                      >
                        <FaApple size={16} /> Apple Pay
                      </button>
                      <button
                        type="button"
                        onClick={() => alert("Initiating Google Pay transaction authorizations...")}
                        className="py-4 px-6 bg-white border border-white/10 text-black rounded-xs text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-neutral-100 transition-colors cursor-pointer"
                      >
                        <FaGoogle size={16} /> Pay
                      </button>
                    </div>
                    <div className="text-center text-[10px] text-neutral-500 mt-2">
                      Authorized wallets bypass secondary credit logs and transfer securely within milliseconds.
                    </div>
                  </div>
                )}

                {/* Secure Badge */}
                <div className="flex items-center gap-3 justify-center p-3 bg-neutral-950 border border-white/5 text-[10px] text-neutral-500 font-semibold uppercase tracking-wider mt-4">
                  <FaShieldAlt className="text-gold-400" size={14} />
                  <span>256-Bit SSL Escrow Protected Connection</span>
                </div>

                <Button type="submit" variant="gold" fullWidth isLoading={paymentState.loading} className="font-bold tracking-widest text-xs py-4 mt-2">
                  AUTHORIZE ESCROW SETTLEMENT
                </Button>

              </form>

            </div>

          </div>

          {/* Right Column: Invoice summary */}
          <aside className="flex flex-col gap-6">
            <div className="glass-card border border-gold-400/25 p-6 md:p-8 rounded-xs shadow-2xl relative overflow-hidden flex flex-col gap-6">
              <div className="absolute top-[-30%] left-[-20%] w-[50%] h-[50%] rounded-full bg-gold-400/5 blur-[80px] pointer-events-none" />

              <h3 className="font-serif text-lg text-white font-normal pb-3 border-b border-white/5 tracking-wide text-center">
                Billing Invoice
              </h3>

              <div className="flex flex-col gap-4 text-xs">
                <div>
                  <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold block mb-1">Stay Destination</span>
                  <span className="text-white font-serif text-sm font-semibold">{activeBooking.hotelName}</span>
                </div>
                
                <div className="border-t border-white/5 pt-4">
                  <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold block mb-1">Accommodation</span>
                  <span className="text-neutral-200 font-semibold">{activeBooking.roomName}</span>
                </div>

                <div className="border-t border-white/5 pt-4">
                  <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold block mb-1">Primary Guest</span>
                  <span className="text-neutral-200 font-semibold">
                    {activeBooking.guestDetails.firstName} {activeBooking.guestDetails.lastName}
                  </span>
                  <span className="text-[11px] text-neutral-500 block mt-0.5">{activeBooking.guestDetails.email}</span>
                </div>

                <div className="border-t border-white/5 pt-4 flex flex-col gap-2.5 text-neutral-400">
                  <div className="flex justify-between">
                    <span>Base Accommodation</span>
                    <span className="text-neutral-200 font-mono">{formatCurrency(activeBooking.totalPrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Luxury VAT & Surcharges (12%)</span>
                    <span className="text-neutral-200 font-mono">{formatCurrency(baseTax)}</span>
                  </div>
                  <div className="flex justify-between border-t border-white/5 pt-2.5 text-sm font-semibold">
                    <span className="text-gold-500 uppercase tracking-widest font-serif text-xs">Invoice Total</span>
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

export default PaymentPage;
