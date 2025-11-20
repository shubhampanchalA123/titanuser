import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../Apis/Api";

// ✅ 1. Fetch All Testimonials (with pagination + search)
export const fetchTestimonials = createAsyncThunk(
  "testimonials/fetchTestimonials",
  async ({ page = 1, limit = 10, searchText = "" }, { rejectWithValue }) => {
    try {
      const url = `testimonial-page/all-active-testimonials?page=${page}&limit=${limit}${
        searchText ? `&searchText=${encodeURIComponent(searchText.toLowerCase())}` : ""
      }`;
      const response = await Api.get(url);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || "API failed");
    }
  }
);

// ✅ 2. Fetch Testimonial Detail by ID
export const fetchTestimonialDetail = createAsyncThunk(
  "testimonials/fetchTestimonialDetail",
  async (testimonialPageId, { rejectWithValue }) => {
    try {
      const response = await Api.getWithtoken(`admin/testimonial-page/get-testimonial/${testimonialPageId}`);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || "Failed to fetch testimonial detail");
    }
  }
);

const testimonialsSlice = createSlice({
  name: "testimonials",
  initialState: {
    // List state
    testimonials: [],
    totalPages: 1,
    currentPage: 1,
    totalTestimonials: 0,
    limit: 10,
    searchText: "",
    loading: false,
    error: null,
    status: null,
    message: null,

    // Detail state
    testimonialDetail: null,
    testimonialDetailLoading: false,
    testimonialDetailError: null,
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
      // 🔄 All Testimonials List
      .addCase(fetchTestimonials.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTestimonials.fulfilled, (state, action) => {
        state.loading = false;
        state.testimonials = action.payload.data || [];
        state.totalPages = action.payload?.pagination?.totalPages || 0;
        state.currentPage = action.payload.pagination?.page || 1;
        state.totalTestimonials = action.payload.pagination?.total || 0;
        state.status = action.payload.status;
        state.message = action.payload.message;
      })
      .addCase(fetchTestimonials.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Fetch failed";
      })

      // 🔄 Testimonial Detail
      .addCase(fetchTestimonialDetail.pending, (state) => {
        state.testimonialDetailLoading = true;
        state.testimonialDetailError = null;
      })
      .addCase(fetchTestimonialDetail.fulfilled, (state, action) => {
        state.testimonialDetailLoading = false;
        state.testimonialDetail = action.payload.data;
      })
      .addCase(fetchTestimonialDetail.rejected, (state, action) => {
        state.testimonialDetailLoading = false;
        state.testimonialDetailError = action.payload || "Detail fetch failed";
      });
  },
});

export const { setCurrentPage, setLimit, setSearchText } = testimonialsSlice.actions;
export default testimonialsSlice.reducer;
