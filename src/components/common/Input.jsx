import React, { forwardRef } from "react";

/**
 * Reusable luxury input field supporting label placements, icons, error handling, and RHF registration.
 */
const Input = forwardRef(({
  label,
  name,
  type = "text",
  placeholder,
  error,
  icon: Icon,
  className = "",
  ...props
}, ref) => {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label
          htmlFor={name}
          className="text-xs uppercase tracking-wider text-gold-500 font-semibold font-serif"
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-4 text-gold-500 select-none">
            <Icon size={18} />
          </div>
        )}
        <input
          ref={ref}
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          className={`w-full py-3 bg-neutral-900/60 border rounded-xs text-sm text-neutral-100 placeholder-neutral-500 tracking-wide transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-gold-400 focus:border-gold-400 ${
            Icon ? "pl-12 pr-4" : "px-4"
          } ${
            error 
              ? "border-red-500/50 focus:ring-red-500" 
              : "border-white/10 hover:border-gold-400/30"
          }`}
          {...props}
        />
      </div>
      {error && (
        <span className="text-xs text-red-400 tracking-wide">
          {error.message || error}
        </span>
      )}
    </div>
  );
});

Input.displayName = "Input";

export default Input;
