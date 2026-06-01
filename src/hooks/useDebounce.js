import { useState, useEffect } from "react";

/**
 * Custom hook to debounce rapid value updates (e.g. typing in search inputs).
 * @param {any} value - The input state value to monitor
 * @param {number} delay - Debounce delay duration in milliseconds
 * @returns {any} - The debounced value
 */
export const useDebounce = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};
