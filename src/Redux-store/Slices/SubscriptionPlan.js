// src/redux/slices/activePlanSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../Apis/Api";

// ✅ Async thunk to fetch active plans
export const fetchActivePlans = createAsyncThunk(
  "activePlans/fetchActivePlans",
  async (_, { rejectWithValue }) => {
    try {
      const response = await Api.getWithtoken("post-plan/active-plans");
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || "Failed to fetch active plans");
    }
  }
);

// ✅ Slice setup
const activePlanSlice = createSlice({
  name: "activePlans",
  initialState: {
    plans: [],
    loading: false,
    error: null,
    status: null,
    message: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchActivePlans.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchActivePlans.fulfilled, (state, action) => {
        state.loading = false;
        state.plans = action.payload?.data || [];
        state.status = action.payload.status;
        state.message = action.payload.message;
      })
      .addCase(fetchActivePlans.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

// ✅ Export reducer
export default activePlanSlice.reducer;
