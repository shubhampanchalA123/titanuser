import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../Apis/Api";

// Fetch Notification Count
export const fetchNotificationCount = createAsyncThunk(
  "notification/fetchCount",
  async (_, { rejectWithValue }) => {
    try {
      const response = await Api.getWithtoken("notification/notification-count");
        return response.count;

    } catch (error) {
      return rejectWithValue("Failed to load notification count.");
    }
  }
);

// Fetch Notification List
export const fetchNotificationList = createAsyncThunk(
  "notification/fetchList",
  async (_, { rejectWithValue }) => {
    try {
      const response = await Api.getWithtoken("notification/all-notifications");
      if (Array.isArray(response?.data)) {
        return response.data;
      }
      throw new Error("Invalid list response");
    } catch (error) {
      return rejectWithValue("Failed to load notifications.");
    }
  }
);

// Notification slice
const notificationSlice = createSlice({
  name: "notification",
  initialState: {
    count: 0,
    list: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotificationCount.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotificationCount.fulfilled, (state, action) => {
        state.loading = false;
        state.count = action.payload;
      })
      .addCase(fetchNotificationCount.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchNotificationList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotificationList.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchNotificationList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default notificationSlice.reducer;
