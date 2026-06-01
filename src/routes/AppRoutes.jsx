import React, { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { ROUTES } from "../constants/routes";
import ProtectedRoute from "./ProtectedRoute";
import Loader from "../components/common/Loader";

// Lazy-loaded pages
const HomePage = lazy(() => import("../pages/Home/HomePage"));
const LoginPage = lazy(() => import("../pages/Auth/LoginPage"));
const RegisterPage = lazy(() => import("../pages/Auth/RegisterPage"));
const HotelsPage = lazy(() => import("../pages/Hotels/HotelsPage"));
const HotelDetailsPage = lazy(() => import("../pages/Hotels/HotelDetailsPage"));
const RoomDetailsPage = lazy(() => import("../pages/Hotels/RoomDetailsPage"));
const BookingPage = lazy(() => import("../pages/Booking/BookingPage"));
const PaymentPage = lazy(() => import("../pages/Payment/PaymentPage"));
const BookingSuccessPage = lazy(() => import("../pages/Payment/BookingSuccessPage"));
const ProfilePage = lazy(() => import("../pages/Profile/ProfilePage"));
const WishlistPage = lazy(() => import("../pages/Wishlist/WishlistPage"));
const MyBookingsPage = lazy(() => import("../pages/Booking/MyBookingsPage"));
const ReviewsPage = lazy(() => import("../pages/Reviews/ReviewsPage"));
const AboutPage = lazy(() => import("../pages/About/AboutPage"));
const ContactPage = lazy(() => import("../pages/Contact/ContactPage"));

/**
 * Global Routing Infrastructure. Matches all paths, mounts route guards, and sets loading suspense fallbacks.
 */
const AppRoutes = () => {
  return (
    <>
      {/* Toast notifications engine */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#171717",
            color: "#D4AF37",
            border: "1px solid rgba(212, 175, 55, 0.15)",
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "11px",
            letterSpacing: "0.05em",
            textTransform: "uppercase"
          }
        }}
      />

      <Suspense fallback={<Loader fullScreen />}>
        <Routes>
          {/* Public Core Routes */}
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.HOTELS} element={<HotelsPage />} />
          <Route path={ROUTES.HOTEL_DETAILS} element={<HotelDetailsPage />} />
          <Route path={ROUTES.ROOM_DETAILS} element={<RoomDetailsPage />} />
          <Route path={ROUTES.ABOUT} element={<AboutPage />} />
          <Route path={ROUTES.CONTACT} element={<ContactPage />} />

          {/* Guest Auth Portals */}
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
          <Route path={ROUTES.REGISTER} element={<RegisterPage />} />

          {/* Secure Member Dashboards & Reservation Steps */}
          <Route
            path={ROUTES.BOOKING}
            element={
              <ProtectedRoute>
                <BookingPage />
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.PAYMENT}
            element={
              <ProtectedRoute>
                <PaymentPage />
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.BOOKING_SUCCESS}
            element={
              <ProtectedRoute>
                <BookingSuccessPage />
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.BOOKINGS}
            element={
              <ProtectedRoute>
                <MyBookingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.PROFILE}
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.WISHLIST}
            element={
              <ProtectedRoute>
                <WishlistPage />
              </ProtectedRoute>
            }
          />
          <Route
            path={ROUTES.REVIEWS}
            element={
              <ProtectedRoute>
                <ReviewsPage />
              </ProtectedRoute>
            }
          />

          {/* Fallback Catch-All */}
          <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
        </Routes>
      </Suspense>
    </>
  );
};

export default AppRoutes;
