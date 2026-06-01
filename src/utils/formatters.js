/**
 * Formats a numeric value into a USD currency string.
 * @param {number} amount - The numeric amount
 * @returns {string} - Formatted currency string (e.g. $1,250)
 */
export const formatCurrency = (amount) => {
  if (amount === undefined || amount === null) return "$0";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Formats a date string or object into a human-readable format.
 * @param {string|Date} dateVal - The date to format
 * @returns {string} - Formatted date string (e.g. May 28, 2026)
 */
export const formatDate = (dateVal) => {
  if (!dateVal) return "";
  const d = new Date(dateVal);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

/**
 * Calculates the number of nights between two dates.
 * @param {string|Date} checkIn - The check-in date
 * @param {string|Date} checkOut - The check-out date
 * @returns {number} - Number of nights, defaulting to 1 if negative or invalid
 */
export const calculateNights = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 1;
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  if (isNaN(start.getTime()) || isNaN(end.getTime())) return 1;
  
  const diffTime = end.getTime() - start.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 1;
};

/**
 * Generates an array of date strings for check-in/out placeholders
 */
export const getTomorrowDateString = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split("T")[0];
};

export const getDayAfterTomorrowDateString = () => {
  const dayAfter = new Date();
  dayAfter.setDate(dayAfter.getDate() + 2);
  return dayAfter.toISOString().split("T")[0];
};
