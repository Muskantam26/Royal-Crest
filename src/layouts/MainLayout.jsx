import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

/**
 * Main application layout wrapping navigation header, viewport page content, and footer.
 */
const MainLayout = ({ children }) => {
  const { pathname } = useLocation();

  // Scroll to top of page on route transitions
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-neutral-950 text-neutral-300 overflow-x-hidden selection:bg-gold-400 selection:text-black">
      {/* Navigation Header */}
      <Navbar />

      {/* Primary Page Content Container */}
      <main className="flex-1 pb-16">
        {children}
      </main>

      {/* Footer Details */}
      <Footer />
    </div>
  );
};

export default MainLayout;
