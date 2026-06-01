import React from "react";

/**
 * Reusable luxury glassmorphic table for dashboards, invoices, and bookings history.
 */
const Table = ({
  headers = [],
  children,
  className = "",
}) => {
  return (
    <div className={`w-full overflow-x-auto custom-scrollbar rounded-xs border border-white/5 shadow-2xl ${className}`}>
      <table className="w-full text-left border-collapse bg-neutral-900/40 backdrop-blur-md">
        <thead>
          <tr className="border-b border-gold-400/20 bg-neutral-950/70">
            {headers.map((header, idx) => (
              <th
                key={idx}
                className="py-4 px-6 text-xs uppercase tracking-[0.2em] font-serif text-gold-400 font-semibold"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5 text-neutral-300 text-sm">
          {children}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
