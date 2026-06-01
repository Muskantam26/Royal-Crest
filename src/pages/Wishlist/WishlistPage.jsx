import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaBookmark, FaRegHeart } from "react-icons/fa";
import { HOTELS_DATA } from "../../constants/mockData";
import MainLayout from "../../layouts/MainLayout";
import SectionTitle from "../../components/common/SectionTitle";
import HotelCard from "../../components/cards/HotelCard";
import EmptyState from "../../components/common/EmptyState";

/**
 * Premium Protected WishlistPage for tracking saved stately resorts and suites.
 */
const WishlistPage = () => {
  const navigate = useNavigate();
  const wishlistIds = useSelector((state) => state.wishlist.items);

  // Filter global hotels by saved items
  const savedHotels = HOTELS_DATA.filter((hotel) => wishlistIds.includes(hotel.id));

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-6 pt-12">
        
        {/* Section title */}
        <SectionTitle
          title="Stately Wishlist"
          subtitle="Your Curated Sanctuary Stays"
          align="left"
          className="mb-6"
        />

        {savedHotels.length === 0 ? (
          <EmptyState
            title="Wishlist is Empty"
            message="You have not saved any stately resorts or suites to your wishlist collections yet."
            icon={FaBookmark}
            actionText="DISCOVER DESTINATIONS"
            onActionClick={() => navigate("/hotels")}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6">
            {savedHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        )}

      </div>
    </MainLayout>
  );
};

export default WishlistPage;
