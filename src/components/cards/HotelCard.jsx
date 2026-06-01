import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaStar, FaHeart, FaRegHeart } from "react-icons/fa";
import { toggleWishlist } from "../../features/wishlist/wishlistSlice";
import { formatCurrency } from "../../utils/formatters";
import Button from "../common/Button";

/**
 * Reusable luxury HotelCard with smooth animations, hover details, and wishlist synchronization.
 */
const HotelCard = ({ hotel }) => {
  const dispatch = useDispatch();
  const wishlist = useSelector((state) => state.wishlist.items);
  const isWishlisted = wishlist.includes(hotel.id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(hotel.id));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="glass-card glass-card-hover group flex flex-col h-full overflow-hidden"
    >
      {/* Hotel Image Container */}
      <div className="relative h-64 overflow-hidden shrink-0">
        <img
          src={hotel.image}
          alt={hotel.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Transparent Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-neutral-950/80 via-transparent to-transparent" />

        {/* Floating Location Tag */}
        <div className="absolute top-4 left-4 bg-neutral-950/80 backdrop-blur-md border border-white/10 px-3.5 py-1.5 rounded-xs flex items-center gap-1.5 text-xs text-neutral-300">
          <FaMapMarkerAlt className="text-gold-400" />
          <span className="font-semibold tracking-wider">{hotel.location}</span>
        </div>

        {/* Floating Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-neutral-950/80 backdrop-blur-md border border-white/10 flex items-center justify-center text-gold-400 hover:bg-gold-400 hover:text-black transition-all duration-300 hover:scale-110 shadow-lg cursor-pointer"
          aria-label="wishlist hotel toggle"
        >
          {isWishlisted ? <FaHeart size={16} /> : <FaRegHeart size={16} />}
        </button>
      </div>

      {/* Hotel Description Section */}
      <div className="p-6 flex flex-col flex-1 gap-4">
        {/* Rating and Price */}
        <div className="flex justify-between items-center text-xs">
          <div className="flex items-center gap-1 text-gold-400">
            <FaStar />
            <span className="font-semibold">{hotel.rating.toFixed(2)}</span>
            <span className="text-neutral-500">({hotel.reviewsCount} reviews)</span>
          </div>
          <div className="text-neutral-400">
            from <span className="text-gold-400 font-serif text-lg font-bold">{formatCurrency(hotel.basePrice)}</span>/night
          </div>
        </div>

        {/* Name and Description */}
        <div className="flex-1 flex flex-col gap-2">
          <h3 className="font-serif text-xl text-white group-hover:text-gold-400 transition-colors tracking-wide font-normal">
            {hotel.name}
          </h3>
          <p className="text-xs text-neutral-400 line-clamp-3 leading-relaxed">
            {hotel.description}
          </p>
        </div>

        {/* Curated Amenities Badges (Show first 3) */}
        <div className="flex flex-wrap gap-1.5 my-2">
          {hotel.amenities.slice(0, 3).map((amenity, idx) => (
            <span
              key={idx}
              className="text-[10px] uppercase tracking-widest bg-neutral-900 border border-white/5 text-gold-500 px-2 py-1"
            >
              {amenity}
            </span>
          ))}
          {hotel.amenities.length > 3 && (
            <span className="text-[10px] uppercase tracking-widest bg-neutral-900 border border-white/5 text-neutral-500 px-2 py-1">
              +{hotel.amenities.length - 3} more
            </span>
          )}
        </div>

        {/* CTA Button */}
        <Link to={`/hotels/${hotel.id}`} className="mt-auto block">
          <Button variant="gold" fullWidth className="text-xs tracking-widest font-bold py-2.5">
            EXPLORE RESORT
          </Button>
        </Link>
      </div>
    </motion.div>
  );
};

export default HotelCard;
