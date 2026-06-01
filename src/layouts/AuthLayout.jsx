import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaCrown, FaArrowLeft } from "react-icons/fa";

/**
 * Premium specialized AuthLayout for login, registration, and credential recovery forms.
 */
const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-black flex flex-col justify-center items-center p-6 relative overflow-hidden">
      
      {/* Background Gold Glowing Radial Accents */}
      <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] rounded-full bg-gold-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] rounded-full bg-gold-400/5 blur-[120px] pointer-events-none" />

      {/* Floating Return Arrow */}
      <Link
        to="/"
        className="absolute top-8 left-8 text-neutral-400 hover:text-gold-400 transition-colors flex items-center gap-2 text-xs uppercase tracking-widest font-semibold"
      >
        <FaArrowLeft size={10} /> Back to Sanctuary
      </Link>

      {/* Brand Backplate */}
      <div className="flex flex-col items-center gap-2 mb-8 select-none">
        <FaCrown className="text-gold-400 animate-pulse" size={24} />
        <span className="font-serif text-xl tracking-[0.25em] text-white font-normal">
          ROYAL CREST
        </span>
        <span className="text-[9px] tracking-[0.4em] uppercase text-gold-500 font-bold">
          Luxury Collection
        </span>
      </div>

      {/* Central Glassmorphic Form Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md glass-card border border-gold-400/15 p-8 md:p-10 rounded-xs shadow-2xl z-10"
      >
        {children}
      </motion.div>
    </div>
  );
};

export default AuthLayout;
