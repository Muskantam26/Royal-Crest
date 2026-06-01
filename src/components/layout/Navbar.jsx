import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes, FaUserCircle, FaSignOutAlt, FaCrown, FaBookmark } from "react-icons/fa";
import { logout } from "../../features/auth/authSlice";
import { ROUTES } from "../../constants/routes";

/**
 * Sticky blurred luxury Navbar with fully responsive mobile hamburger overlays and auth reactive indicators.
 */
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const wishlistCount = useSelector((state) => state.wishlist.items.length);

  const handleLogout = () => {
    dispatch(logout());
    setIsOpen(false);
    navigate(ROUTES.HOME);
  };

  const navLinks = [
    { path: ROUTES.HOME, label: "Home" },
    { path: ROUTES.HOTELS, label: "Destinations" },
    { path: ROUTES.ABOUT, label: "Heritage" },
    { path: ROUTES.CONTACT, label: "Concierge" }
  ];

  const activeStyle = "text-gold-400 font-semibold border-b border-gold-400/50 pb-1";
  const inactiveStyle = "text-neutral-300 hover:text-gold-400 transition-colors duration-300 pb-1";

  return (
    <header className="sticky top-0 left-0 right-0 z-40 bg-neutral-950/70 backdrop-blur-md border-b border-white/5 shadow-2xl">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to={ROUTES.HOME} className="flex items-center gap-2 select-none group">
          <FaCrown className="text-gold-400 group-hover:scale-110 transition-transform duration-500" size={20} />
          <span className="font-serif text-lg md:text-xl tracking-[0.2em] text-white font-normal group-hover:text-gold-400 transition-colors">
            ROYAL CREST
          </span>
        </Link>

        {/* Desktop Navigation Link Grids */}
        <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.2em]">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}
            >
              {link.label}
            </NavLink>
          ))}
          {isAuthenticated && (
            <>
              <NavLink
                to={ROUTES.WISHLIST}
                className={({ isActive }) => `${isActive ? activeStyle : inactiveStyle} flex items-center gap-1.5`}
              >
                <FaBookmark className="text-gold-400" size={10} />
                Saved ({wishlistCount})
              </NavLink>
              <NavLink
                to={ROUTES.BOOKINGS}
                className={({ isActive }) => (isActive ? activeStyle : inactiveStyle)}
              >
                My Bookings
              </NavLink>
            </>
          )}
        </nav>

        {/* Desktop Auth Section */}
        <div className="hidden lg:flex items-center gap-5">
          {isAuthenticated ? (
            <div className="flex items-center gap-5">
              <Link
                to={ROUTES.PROFILE}
                className="flex items-center gap-2 border border-gold-400/10 hover:border-gold-400/30 px-4 py-2 bg-neutral-900/40 rounded-xs text-xs uppercase tracking-wider text-neutral-200 transition-colors duration-300"
              >
                <FaUserCircle className="text-gold-400" size={16} />
                <span>{user?.name?.split(" ")[0] || "Profile"}</span>
              </Link>
              <button
                onClick={handleLogout}
                className="text-neutral-400 hover:text-red-400 transition-colors p-2 text-xs uppercase tracking-widest flex items-center gap-1 cursor-pointer"
                title="Logout"
              >
                <FaSignOutAlt size={14} />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <Link
              to={ROUTES.LOGIN}
              className="border border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-black font-semibold text-xs uppercase tracking-[0.2em] px-6 py-2.5 rounded-xs transition-all duration-300 hover:shadow-lg hover:shadow-gold-400/10"
            >
              LOGIN
            </Link>
          )}
        </div>

        {/* Mobile Hamburger toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-gold-400 hover:text-white p-2 transition-colors cursor-pointer"
          aria-label="Toggle menu"
        >
          {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-neutral-950 border-b border-white/5 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6 text-sm uppercase tracking-widest">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    isActive ? "text-gold-400 font-bold" : "text-neutral-300"
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              {isAuthenticated && (
                <>
                  <NavLink
                    to={ROUTES.WISHLIST}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      isActive ? "text-gold-400 font-bold" : "text-neutral-300"
                    }
                  >
                    Wishlist ({wishlistCount})
                  </NavLink>
                  <NavLink
                    to={ROUTES.BOOKINGS}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      isActive ? "text-gold-400 font-bold" : "text-neutral-300"
                    }
                  >
                    My Stays
                  </NavLink>
                  <NavLink
                    to={ROUTES.PROFILE}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      isActive ? "text-gold-400 font-bold flex items-center gap-1.5" : "text-neutral-300 flex items-center gap-1.5"
                    }
                  >
                    <FaUserCircle className="text-gold-400" /> Account Settings
                  </NavLink>
                  <button
                    onClick={handleLogout}
                    className="text-red-400 text-left uppercase tracking-widest font-semibold flex items-center gap-2 pt-2 border-t border-white/5 cursor-pointer"
                  >
                    <FaSignOutAlt size={14} /> Sign Out
                  </button>
                </>
              )}

              {!isAuthenticated && (
                <Link
                  to={ROUTES.LOGIN}
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center border border-gold-400 text-gold-400 font-bold py-3 rounded-xs transition-colors hover:bg-gold-400 hover:text-black block"
                >
                  LOGIN
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
