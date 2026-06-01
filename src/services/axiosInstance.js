import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://api.royalcrest.com/v1";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Request interceptor to inject Authorization token on requests
axiosInstance.interceptors.request.use(
  (config) => {
    try {
      const token = localStorage.getItem("royal_crest_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (e) {
      console.error("Failed to retrieve token from storage:", e);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle session expiration or global errors
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Handle standard server responses
      if (error.response.status === 401) {
        console.warn("Session expired. Dispatching logout action...");
        try {
          localStorage.removeItem("royal_crest_user");
          localStorage.removeItem("royal_crest_token");
          window.location.href = "/login";
        } catch (e) {
          console.error(e);
        }
      }
    } else if (error.request) {
      console.error("Network interface error. Failed to reach api server.");
    } else {
      console.error("Request generation error:", error.message);
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
