import React, { forwardRef } from "react";
import { FaChevronDown } from "react-icons/fa";

/**
 * Reusable premium select dropdown styling matching the luxury design systems.
 */
const Select = forwardRef(({
  label,
  name,
  options = [],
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
          <div className="absolute left-4 text-gold-500 select-none pointer-events-none">
            <Icon size={18} />
          </div>
        )}
        <select
          ref={ref}
          id={name}
          name={name}
          className={`w-full py-3 bg-neutral-900/60 border rounded-xs text-sm text-neutral-100 placeholder-neutral-500 tracking-wide transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-gold-400 focus:border-gold-400 appearance-none ${
            Icon ? "pl-12 pr-10" : "pl-4 pr-10"
          } ${
            error 
              ? "border-red-500/50 focus:ring-red-500" 
              : "border-white/10 hover:border-gold-400/30"
          }`}
          {...props}
        >
          {placeholder && <option value="" className="bg-neutral-950 text-neutral-500">{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-neutral-950 text-neutral-200">
              {opt.label}
            </option>
          ))}
        </select>
        <div className="absolute right-4 text-gold-500 select-none pointer-events-none">
          <FaChevronDown size={12} />
        </div>
      </div>
      {error && (
        <span className="text-xs text-red-400 tracking-wide">
          {error.message || error}
        </span>
      )}
    </div>
  );
});

Select.displayName = "Select";

export default Select;
