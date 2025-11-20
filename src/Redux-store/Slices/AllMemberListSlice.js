import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../Apis/Api"; // Assuming this is your API utility

// Fetch all members with optional search and activeOnly
export const fetchAllMembers = createAsyncThunk(
  "allMemberList/fetchAllMembers",
  async ({ role, searchText, activeOnly }, { rejectWithValue }) => {
    try {
      // Build query string dynamically
      const queryParams = new URLSearchParams();
      if (role) queryParams.append("role", role);
      if (searchText) queryParams.append("searchText", encodeURIComponent(searchText));
      if (activeOnly) queryParams.append("activeOnly", "true");

      const query = queryParams.toString() ? `?${queryParams.toString()}` : "";
      const response = await Api.getWithtoken(`user/all-active-users${query}`);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to fetch all members");
    }
  }
);

const allMemberListSlice = createSlice({
  name: "allMemberList",
  initialState: {
    users: [], // List of all members
    loading: false, // Loading state for API calls
    error: null, // Error state for API calls
  },
  reducers: {
    // Reset members data
    resetMembers: (state) => {
      state.users = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllMembers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllMembers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = Array.isArray(action.payload.data) ? action.payload.data : [];
      })
      .addCase(fetchAllMembers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch all members";
        state.users = [];
      });
  },
});

export const { resetMembers } = allMemberListSlice.actions;
export default allMemberListSlice.reducer;