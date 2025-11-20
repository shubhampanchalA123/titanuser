// src/store/features/profileSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../Apis/Api";

// Async thunk for fetching profile
export const fetchProfile = createAsyncThunk(
  "profile/fetchProfile",
  async (userId, { rejectWithValue }) => {
    try {
      const response = await Api.getWithtoken(`auth/profile/${userId}`);
      return response.data || {};
    } catch (error) {
      return rejectWithValue(error.message || "Failed to fetch profile");
    }
  }
);

// Async thunk for fetching user profile (stores data differently)
export const fetchUserProfile = createAsyncThunk(
  "profile/fetchUserProfile",
  async (userId, { rejectWithValue }) => {
    try {
      const response = await Api.getWithtoken(`auth/profile/${userId}`);
      return response.data || {};
    } catch (error) {
      return rejectWithValue(error.message || "Failed to fetch user profile");
    }
  }
);

// Async thunk for updating profile (consistent error handling)
export const updateProfile = createAsyncThunk(
  "profile/updateProfile",
  async (profileData, { rejectWithValue }) => {
    try {
      const response = await Api.putWithtoken("auth/profile-update", profileData);
      return response.data || {};
    } catch (error) {
      return rejectWithValue(error.message || "Failed to update profile");
    }
  }
);

// Async thunk for fetching user ratings summary
export const fetchUserRatingsSummary = createAsyncThunk(
  "profile/fetchUserRatingsSummary",
  async (userId, { rejectWithValue }) => {
    try {
      const response = await Api.getWithtoken(`user/ratings-summary/${userId}`);
      return response.data || {};
    } catch (error) {
      return rejectWithValue(error.message || "Failed to fetch user ratings summary");
    }
  }
);

// Profile slice
const profileSlice = createSlice({
  name: "profile",
  initialState: {
    profile: null,
    userProfile: null, // Separate key for user profile data
    loading: false,
    error: null,
    userProfileLoading: false,
    userProfileError: null,
    isUpdating: false,
    updateError: null,
    ratingsSummary: null,
    ratingsLoading: false,
    ratingsError: null
  },
  reducers: {
    clearProfile: (state) => {
      state.profile = null;
      state.userProfile = null;
      state.error = null;
      state.userProfileError = null;
      state.updateError = null;
    },
    clearUpdateError: (state) => {
      state.updateError = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch Profile cases
      .addCase(fetchProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Fetch User Profile cases (stores in userProfile instead of profile)
      .addCase(fetchUserProfile.pending, (state) => {
        state.userProfileLoading = true;
        state.userProfileError = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.userProfileLoading = false;
        state.userProfile = action.payload;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.userProfileLoading = false;
        state.userProfileError = action.payload;
      })
      
      // Update Profile cases
      .addCase(updateProfile.pending, (state) => {
        state.isUpdating = true;
        state.updateError = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.profile = action.payload;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.isUpdating = false;
        state.updateError = action.payload;
      })

      // Fetch Ratings Summary cases
      .addCase(fetchUserRatingsSummary.pending, (state) => {
        state.ratingsLoading = true;
        state.ratingsError = null;
      })
      .addCase(fetchUserRatingsSummary.fulfilled, (state, action) => {
        state.ratingsLoading = false;
        state.ratingsSummary = action.payload;
      })
      .addCase(fetchUserRatingsSummary.rejected, (state, action) => {
        state.ratingsLoading = false;
        state.ratingsError = action.payload;
      });
  },
});

// Export actions
export const { clearProfile, clearUpdateError } = profileSlice.actions;
export default profileSlice.reducer;