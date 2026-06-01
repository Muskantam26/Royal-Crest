import React from "react";

/**
 * Reusable elegant luxury loading spinner matching the Royal Crest gold theme.
 */
const Loader = ({ size = "md", light = false, fullPage = false }) => {
  const sizeClasses = {
    sm: "w-5 h-5 border-2",
    md: "w-10 h-10 border-2",
    lg: "w-16 h-16 border-3",
  };

  const borderColors = light 
    ? "border-black/20 border-t-black" 
    : "border-gold-400/20 border-t-gold-400";

  const loaderElement = (
    <div className="flex flex-col items-center justify-center gap-4">
      <div
        className={`animate-spin rounded-full ${sizeClasses[size]} ${borderColors}`}
        role="status"
        aria-label="loading"
      />
      {fullPage && (
        <span className="font-serif text-gold-400 tracking-widest text-sm animate-pulse">
          ROYAL CREST
        </span>
      )}
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black">
        {loaderElement}
      </div>
    );
  }

  return loaderElement;
};

export default Loader;
