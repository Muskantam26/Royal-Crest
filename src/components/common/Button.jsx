import React from "react";
import { motion } from "framer-motion";
import Loader from "./Loader";

/**
 * Reusable premium button component with smooth Framer Motion micro-interactions.
 */
const Button = ({
  children,
  onClick,
  type = "button",
  variant = "gold", // 'gold' | 'outline' | 'dark' | 'glass'
  size = "md", // 'sm' | 'md' | 'lg'
  isLoading = false,
  disabled = false,
  className = "",
  fullWidth = false,
}) => {
  const baseStyles = "inline-flex items-center justify-center font-semibold rounded-xs tracking-wider transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-gold-400 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const sizeStyles = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const variantStyles = {
    gold: "gold-gradient-bg text-black hover:brightness-110 shadow-lg hover:shadow-gold-400/20 active:brightness-95",
    outline: "border border-gold-400 text-gold-400 hover:bg-gold-400/10 active:bg-gold-400/20",
    dark: "bg-neutral-900 border border-neutral-800 text-neutral-200 hover:bg-neutral-800 active:bg-neutral-950",
    glass: "glass-card text-white hover:bg-white/10 active:bg-white/20 border-white/10",
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      whileHover={!disabled && !isLoading ? { scale: 1.02 } : {}}
      whileTap={!disabled && !isLoading ? { scale: 0.98 } : {}}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthStyle} ${className}`}
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <Loader size="sm" light={variant === "gold"} />
          <span>Processing...</span>
        </span>
      ) : (
        children
      )}
    </motion.button>
  );
};

export default Button;
