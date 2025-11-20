import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../Apis/Api"; // Assuming this is your API utility

// Fetch all active users
export const fetchActiveUsers = createAsyncThunk(
  "memberList/fetchActiveUsers",
  async ({ role, limit, activeOnly }, { rejectWithValue }) => {
    try {
      // Build query string dynamically
      const queryParams = new URLSearchParams();
      if (role) queryParams.append("role", role);
      queryParams.append("limit", limit);
      if (activeOnly) queryParams.append("activeOnly", "true");

      const query = queryParams.toString() ? `?${queryParams.toString()}` : "";
      const response = await Api.getWithtoken(`user/all-active-users${query}`);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to fetch active users");
    }
  }
);

const memberListSlice = createSlice({
  name: "memberList",
  initialState: {
    users: [], // List of active users
    loading: false, // Loading state for API calls
    error: null, // Error state for API calls
  },
  reducers: {
    // Reset users data
    resetUsers: (state) => {
      state.users = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch Active Users
    builder
      .addCase(fetchActiveUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchActiveUsers.fulfilled, (state, action) => {
        state.loading = false;
        // Extract data from response
        state.users = Array.isArray(action.payload.data) ? action.payload.data : [];
      })
      .addCase(fetchActiveUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch active users";
        state.users = []; // Reset users on error
      });
  },
});

export const { resetUsers } = memberListSlice.actions;
export default memberListSlice.reducer;