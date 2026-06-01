import React from "react";
import { motion } from "framer-motion";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

/**
 * Reusable luxury ReviewCard for displaying customer testimonials and ratings.
 */
const ReviewCard = ({ review }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card p-6 md:p-8 rounded-xs border border-white/5 relative flex flex-col justify-between gap-6 hover:border-gold-400/20 transition-all duration-300 shadow-xl"
    >
      <div className="absolute top-6 right-6 text-gold-400/10 pointer-events-none select-none">
        <FaQuoteLeft size={48} />
      </div>

      <div className="flex flex-col gap-4">
        {/* Rating Stars */}
        <div className="flex items-center gap-1.5 text-gold-400">
          {Array.from({ length: 5 }).map((_, idx) => (
            <FaStar
              key={idx}
              className={idx < review.rating ? "text-gold-400" : "text-neutral-700"}
              size={12}
            />
          ))}
        </div>

        {/* Comment */}
        <p className="text-neutral-300 text-sm leading-relaxed italic font-light font-sans">
          "{review.comment}"
        </p>
      </div>

      {/* Reviewer Details */}
      <div className="flex items-center gap-4 border-t border-white/5 pt-4">
        <img
          src={review.avatar}
          alt={review.author}
          className="w-11 h-11 rounded-full object-cover border border-gold-400/20"
        />
        <div className="flex flex-col gap-0.5">
          <span className="font-serif text-sm font-semibold text-white tracking-wide">
            {review.author}
          </span>
          <span className="text-[10px] text-neutral-500 font-medium uppercase tracking-wider">
            {review.date}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default ReviewCard;
