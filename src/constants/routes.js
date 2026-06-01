/**
 * Application Routing Constants.
 * Centralized registry of all paths to prevent hardcoding and avoid deployment bugs.
 */
export const ROUTES = {
  HOME: "/",
  HOTELS: "/hotels",
  HOTEL_DETAILS: "/hotels/:id",
  ROOM_DETAILS: "/hotels/:hotelId/rooms/:roomId",
  ABOUT: "/about",
  CONTACT: "/contact",
  LOGIN: "/login",
  REGISTER: "/register",
  BOOKING: "/booking",
  PAYMENT: "/payment",
  BOOKING_SUCCESS: "/booking-success",
  BOOKINGS: "/bookings",
  PROFILE: "/profile",
  WISHLIST: "/wishlist",
  REVIEWS: "/reviews",
};

/**
 * Route generators for dynamic paths with parameters.
 */
export const getRoute = {
  home: () => ROUTES.HOME,
  hotels: () => ROUTES.HOTELS,
  hotelDetails: (id) => `/hotels/${id}`,
  roomDetails: (hotelId, roomId) => `/hotels/${hotelId}/rooms/${roomId}`,
  about: () => ROUTES.ABOUT,
  contact: () => ROUTES.CONTACT,
  login: () => ROUTES.LOGIN,
  register: () => ROUTES.REGISTER,
  booking: () => ROUTES.BOOKING,
  payment: () => ROUTES.PAYMENT,
  bookingSuccess: () => ROUTES.BOOKING_SUCCESS,
  bookings: () => ROUTES.BOOKINGS,
  profile: () => ROUTES.PROFILE,
  wishlist: () => ROUTES.WISHLIST,
  reviews: () => ROUTES.REVIEWS,
};
