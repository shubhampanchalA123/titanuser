import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../Apis/Api";

// ✅ 1. Fetch list of experts
export const fetchExperts = createAsyncThunk(
  "expertHighlight/fetchExperts",
  async ({ page = 1, limit = 10, searchText = "" }, { rejectWithValue }) => {
    try {
      const url = `expert-page/all-active-experts?page=${page}&limit=${limit}${
        searchText ? `&searchText=${encodeURIComponent(searchText.toLowerCase())}` : ""
      }`;
      const response = await Api.get(url);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "API failed"
      );
    }
  }
);

// ✅ 2. Fetch single expert detail
export const fetchExpertDetail = createAsyncThunk(
  "expertHighlight/fetchExpertDetail",
  async (expertPageId, { rejectWithValue }) => {
    try {
      const response = await Api.getWithtoken(`admin/expert-page/get-expert/${expertPageId}`);
      return response;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to fetch expert detail"
      );
    }
  }
);

const expertHighlightSlice = createSlice({
  name: "expertHighlight",
  initialState: {
    experts: [],
    totalPages: 0,
    currentPage: 1,
    totalExperts: 0,
    limit: 10,
    searchText: "",
    loading: false,
    error: null,
    status: null,
    message: null,

    // ✅ Expert Detail fields
    expertDetail: null,
    expertDetailLoading: false,
    expertDetailError: null,
  },

  reducers: {
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setLimit: (state, action) => {
      state.limit = action.payload;
      state.currentPage = 1;
    },
    setSearchText: (state, action) => {
      state.searchText = action.payload;
      state.currentPage = 1;
    },
  },

  extraReducers: (builder) => {
    builder

      // 🔄 Expert List
      .addCase(fetchExperts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchExperts.fulfilled, (state, action) => {
        state.loading = false;
        state.experts = action.payload.data || [];
        state.totalExperts = action.payload.pagination?.total || 0;
        state.currentPage = action.payload.pagination?.page || 1;
        state.totalPages =
          action.payload.pagination?.totalPages || Math.ceil(state.totalExperts / state.limit);
        state.status = action.payload.status;
        state.message = action.payload.message;
      })
      .addCase(fetchExperts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Fetch failed";
      })

      // 🔄 Expert Detail
      .addCase(fetchExpertDetail.pending, (state) => {
        state.expertDetailLoading = true;
        state.expertDetailError = null;
      })
      .addCase(fetchExpertDetail.fulfilled, (state, action) => {
        state.expertDetailLoading = false;
        state.expertDetail = action.payload.data;
      })
      .addCase(fetchExpertDetail.rejected, (state, action) => {
        state.expertDetailLoading = false;
        state.expertDetailError = action.payload || "Failed to load expert detail";
      });
  },
});

export const { setCurrentPage, setLimit, setSearchText } = expertHighlightSlice.actions;
export default expertHighlightSlice.reducer;
