import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaCalendarTimes, FaBookmark } from "react-icons/fa";
import MainLayout from "../../layouts/MainLayout";
import SectionTitle from "../../components/common/SectionTitle";
import BookingCard from "../../components/cards/BookingCard";
import EmptyState from "../../components/common/EmptyState";

/**
 * Premium Protected MyBookingsPage displaying active stay calendars and receipts.
 */
const MyBookingsPage = () => {
  const navigate = useNavigate();
  const bookingsList = useSelector((state) => state.booking.userBookings);

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto px-6 pt-12">
        
        {/* Section title */}
        <SectionTitle
          title="Stately Reservations"
          subtitle="Your Historical Check-In Logs"
          align="left"
          className="mb-6"
        />

        {bookingsList.length === 0 ? (
          <EmptyState
            title="No Bookings Found"
            message="You have no registered active, past, or cancelled reservation logs inside our stately catalogs."
            icon={FaCalendarTimes}
            actionText="DISCOVER LUXURY SUITES"
            onActionClick={() => navigate("/hotels")}
          />
        ) : (
          <div className="flex flex-col gap-8 mt-6">
            {bookingsList.map((booking) => (
              <BookingCard key={booking.id} booking={booking} />
            ))}
          </div>
        )}

      </div>
    </MainLayout>
  );
};

export default MyBookingsPage;
