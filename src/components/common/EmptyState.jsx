import React from "react";
import { motion } from "framer-motion";
import Button from "./Button";

/**
 * Reusable premium empty state banner for wishlists, reviews, and bookings.
 */
const EmptyState = ({
  title,
  message,
  icon: Icon,
  actionText,
  onActionClick,
  className = "",
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`flex flex-col items-center justify-center text-center p-8 md:p-12 glass-card rounded-xs border border-white/5 max-w-lg mx-auto my-8 ${className}`}
    >
      {Icon && (
        <div className="w-16 h-16 rounded-full bg-neutral-900 border border-gold-400/20 flex items-center justify-center text-gold-400 mb-6 shadow-xl shadow-gold-400/5">
          <Icon size={28} />
        </div>
      )}
      <h3 className="font-serif text-xl md:text-2xl text-white font-medium mb-3 tracking-wide">
        {title}
      </h3>
      <p className="text-neutral-400 text-sm max-w-sm mb-8 leading-relaxed">
        {message}
      </p>
      {actionText && onActionClick && (
        <Button onClick={onActionClick} variant="gold" size="md">
          {actionText}
        </Button>
      )}
    </motion.div>
  );
};

export default EmptyState;
