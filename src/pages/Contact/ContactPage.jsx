import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { FaPaperPlane, FaCrown, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import toast from "react-hot-toast";
import MainLayout from "../../layouts/MainLayout";
import SectionTitle from "../../components/common/SectionTitle";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

// Validations schema
const schema = yup.object().shape({
  name: yup.string().min(3, "Name must be at least 3 characters").required("Your name is required"),
  email: yup.string().email("Invalid email format").required("Stately email is required"),
  subject: yup.string().min(4, "Subject must be at least 4 characters").required("Subject header is required"),
  message: yup.string().min(15, "Inquiry details must be at least 15 characters").required("Inquiry details are required"),
});

/**
 * Premium luxury ContactPage containing concierge inquiry forms and office directories.
 */
const ContactPage = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    alert("Inquiry successfully delivered. Welcome to Royal Crest Escrow Desk. A Master Concierge member will parchment details shortly.");
    toast.success("Concierge inquiry dispatched successfully.", {
      className: "toast-luxury"
    });
    reset();
  };

  return (
    <MainLayout>
      
      {/* Immersive Sub-Header Background */}
      <section className="relative h-[45vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1920&q=80"
            alt="Royal Crest Contact"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-neutral-950/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 text-center px-6">
          <span className="text-[10px] uppercase tracking-[0.3em] text-gold-400 font-bold block mb-2">
            bespoke guest channels
          </span>
          <h1 className="font-serif text-3xl md:text-5xl text-white font-normal tracking-wide leading-tight">
            Consult Our Concierge
          </h1>
        </div>
      </section>

      {/* Narrative grid */}
      <section className="max-w-7xl mx-auto px-6 py-24 flex flex-col lg:flex-row gap-16 items-start">
        
        {/* Left column: Contact directories */}
        <div className="w-full lg:w-96 flex flex-col gap-8 shrink-0">
          <div className="glass-card p-6 md:p-8 border border-white/5 rounded-xs flex flex-col gap-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-[-30%] left-[-20%] w-[50%] h-[50%] rounded-full bg-gold-400/5 blur-[80px] pointer-events-none" />

            <h3 className="font-serif text-lg text-white font-medium tracking-wide flex items-center gap-2 pb-3 border-b border-white/5">
              <FaCrown className="text-gold-400" size={14} />
              Concierge Desks
            </h3>

            <div className="flex flex-col gap-5 text-xs text-neutral-400">
              
              <div className="flex gap-4">
                <FaMapMarkerAlt className="text-gold-400 shrink-0 mt-0.5" size={14} />
                <div>
                  <h4 className="font-serif text-white font-semibold mb-1">Corporate Mayfair Office</h4>
                  <p className="leading-relaxed">12 Berkley Square, Mayfair, London, UK</p>
                </div>
              </div>

              <div className="flex gap-4 border-t border-white/5 pt-4">
                <FaPhone className="text-gold-400 shrink-0 mt-0.5" size={14} />
                <div>
                  <h4 className="font-serif text-white font-semibold mb-1">Escrow Hotline Logs</h4>
                  <p className="leading-relaxed font-mono">+44 20 7946 0958 (London)</p>
                  <p className="leading-relaxed font-mono">+971 4 360 8593 (Dubai)</p>
                </div>
              </div>

              <div className="flex gap-4 border-t border-white/5 pt-4">
                <FaEnvelope className="text-gold-400 shrink-0 mt-0.5" size={14} />
                <div>
                  <h4 className="font-serif text-white font-semibold mb-1">Stately Email Logs</h4>
                  <p className="leading-relaxed text-gold-400">concierge@royalcrest.com</p>
                  <p className="leading-relaxed text-gold-400">reservations@royalcrest.com</p>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Right column: Interactive Form */}
        <div className="flex-1 glass-card p-6 md:p-8 border border-white/5 rounded-xs shadow-xl w-full">
          <SectionTitle
            title="Dispatch a Direct Inquiry"
            subtitle="Let our master concierge customize your itinerary"
            align="left"
            className="mb-6"
          />

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Stately Name"
                name="name"
                placeholder="Lord / Lady Name"
                error={errors.name}
                {...register("name")}
              />
              <Input
                label="Stately Email"
                name="email"
                type="email"
                placeholder="username@domain.com"
                error={errors.email}
                {...register("email")}
              />
            </div>

            <Input
              label="Inquiry Subject Header"
              name="subject"
              placeholder="E.g. Private Yacht Charter request, custom multi-stay billing..."
              error={errors.subject}
              {...register("subject")}
            />

            <div className="flex flex-col gap-1.5">
              <label className="text-xs uppercase tracking-wider text-gold-500 font-semibold font-serif">
                Specific Itinerary Details
              </label>
              <textarea
                placeholder="Please describe your exact itinerary specifications, suite combinations, butler requirements, or private luxury requests in comprehensive detail..."
                rows={5}
                className="w-full p-4 bg-neutral-900/60 border border-white/10 rounded-xs text-xs text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-gold-400 transition-colors custom-scrollbar"
                {...register("message")}
              />
              {errors.message && (
                <span className="text-xs text-red-400">{errors.message.message}</span>
              )}
            </div>

            <Button type="submit" variant="gold" className="font-bold tracking-widest text-xs py-3.5 mt-2 flex items-center justify-center gap-2">
              <FaPaperPlane size={10} /> DISPATCH STATELY INQUIRY
            </Button>

          </form>
        </div>

      </section>

    </MainLayout>
  );
};

export default ContactPage;
