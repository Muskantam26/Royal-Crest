import React from "react";

/**
 * Reusable elegant luxury Skeleton loader for smooth loading states.
 */
const Skeleton = ({ variant = "card", className = "", count = 1 }) => {
  const renderSkeleton = (index) => {
    if (variant === "card") {
      return (
        <div
          key={index}
          className={`glass-card p-4 rounded-xs border border-white/5 animate-pulse flex flex-col gap-4 ${className}`}
        >
          <div className="w-full h-48 bg-neutral-800 rounded-xs" />
          <div className="flex justify-between items-center">
            <div className="h-4 bg-neutral-800 w-1/3 rounded-xs" />
            <div className="h-4 bg-neutral-800 w-1/4 rounded-xs" />
          </div>
          <div className="h-6 bg-neutral-800 w-3/4 rounded-xs" />
          <div className="h-4 bg-neutral-800 w-full rounded-xs" />
          <div className="h-10 bg-neutral-800 w-full mt-2 rounded-xs" />
        </div>
      );
    }

    if (variant === "text") {
      return (
        <div key={index} className={`animate-pulse flex flex-col gap-2 ${className}`}>
          <div className="h-4 bg-neutral-800 w-3/4 rounded-xs" />
          <div className="h-3 bg-neutral-800 w-full rounded-xs" />
          <div className="h-3 bg-neutral-800 w-5/6 rounded-xs" />
        </div>
      );
    }

    if (variant === "list") {
      return (
        <div
          key={index}
          className={`flex gap-4 p-4 border-b border-white/5 animate-pulse ${className}`}
        >
          <div className="w-24 h-20 bg-neutral-800 rounded-xs shrink-0" />
          <div className="flex flex-col gap-2 w-full">
            <div className="h-4 bg-neutral-800 w-1/3 rounded-xs" />
            <div className="h-3 bg-neutral-800 w-2/3 rounded-xs" />
            <div className="h-3 bg-neutral-800 w-1/4 rounded-xs" />
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <>
      {Array.from({ length: count }).map((_, idx) => renderSkeleton(idx))}
    </>
  );
};

export default Skeleton;
