import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";

/**
 * Reusable animated premium modal with backdrop blur and customizable width.
 */
const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = "md", // 'sm' | 'md' | 'lg' | 'xl'
}) => {
  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-xl",
    lg: "max-w-3xl",
    xl: "max-w-5xl",
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className={`relative w-full ${sizeClasses[size]} glass-card border border-gold-400/25 p-6 md:p-8 rounded-xs shadow-2xl z-10 flex flex-col`}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
              {title && (
                <h3 className="font-serif text-xl md:text-2xl text-white font-medium tracking-wide">
                  {title}
                </h3>
              )}
              <button
                onClick={onClose}
                className="text-neutral-400 hover:text-gold-400 transition-colors p-1 border border-transparent hover:border-gold-400/20"
                aria-label="close modal"
              >
                <FaTimes size={16} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 text-sm text-neutral-300 leading-relaxed overflow-y-auto max-h-[70vh] pr-2 custom-scrollbar">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
