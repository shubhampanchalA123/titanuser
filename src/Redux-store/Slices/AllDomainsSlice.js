import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../Apis/Api";

// Async thunk for fetching domains (with pagination and search support)
export const fetchDomains = createAsyncThunk(
  "domains/fetchDomains",
  async ({ page, limit, search } = {}, { rejectWithValue }) => {
    try {
      // Build query string based on parameters
      let url = "domain/all-active-domains";
      if (page || limit || search) {
        const params = new URLSearchParams();
        if (page) params.append("page", page);
        if (limit) params.append("limit", limit);
        if (search) params.append("searchText", search);
        url += `?${params.toString()}`;
      }
      const response = await Api.get(url);
       return response;
    } catch (error) {
      return rejectWithValue(error.message || "Failed to load domains. Please try again.");
    }
  }
);

// Domains slice
const domainsSlice = createSlice({
  name: "domains",
  initialState: {
    domains: [],
    loading: false,
    error: null,
    currentPage: 1,
    totalPages: 0,
    totalItems: 0,
  },
  reducers: {
    // Optional: Reset state if needed
    resetDomains: (state) => {
      state.domains = [];
      state.currentPage = 1;
      state.totalPages = 0;
      state.totalItems = 0;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDomains.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDomains.fulfilled, (state, action) => {
        state.loading = false;
        state.domains = action.payload.data;
        state.totalPages = action.payload.pagination.totalPages;
        state.totalItems = action.payload.pagination.total;
        state.currentPage = action.payload.pagination.currentPage;
      })
      .addCase(fetchDomains.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetDomains } = domainsSlice.actions;
export default domainsSlice.reducer;