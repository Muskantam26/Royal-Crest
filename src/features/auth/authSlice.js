import { createSlice } from "@reduxjs/toolkit";

const getInitialState = () => {
  try {
    const savedUser = localStorage.getItem("royal_crest_user");
    const savedToken = localStorage.getItem("royal_crest_token");
    if (savedUser && savedToken) {
      return {
        user: JSON.parse(savedUser),
        token: savedToken,
        isAuthenticated: true,
        loading: false,
        error: null,
      };
    }
  } catch (e) {
    console.error("Failed to parse stored auth session:", e);
  }
  
  return {
    user: null,
    token: null,
    isAuthenticated: false,
    loading: false,
    error: null,
  };
};

const authSlice = createSlice({
  name: "auth",
  initialState: getInitialState(),
  reducers: {
    authStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.error = null;
      try {
        localStorage.setItem("royal_crest_user", JSON.stringify(action.payload.user));
        localStorage.setItem("royal_crest_token", action.payload.token);
      } catch (e) {
        console.error("Failed to save auth session to storage:", e);
      }
    },
    authFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;
      try {
        localStorage.removeItem("royal_crest_user");
        localStorage.removeItem("royal_crest_token");
      } catch (e) {
        console.error("Failed to clear auth session from storage:", e);
      }
    },
    updateProfile: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      try {
        localStorage.setItem("royal_crest_user", JSON.stringify(state.user));
      } catch (e) {
        console.error("Failed to update profile in storage:", e);
      }
    }
  }
});

export const { authStart, loginSuccess, authFailure, logout, updateProfile } = authSlice.actions;
export default authSlice.reducer;
