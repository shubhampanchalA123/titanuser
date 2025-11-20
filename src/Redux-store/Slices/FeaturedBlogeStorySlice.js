import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../Apis/Api";

// ✅ 1. Fetch List of Blogs
export const fetchFeaturedStories = createAsyncThunk(
  "featuredStories/fetchFeaturedStories",
  async ({ page = 1, limit = 6, searchText = "" }, { rejectWithValue }) => {
    try {
      const response = await Api.get(`blog/all-active-blogs?page=${page}&limit=${limit}${searchText ? `&searchText=${encodeURIComponent(searchText)}` : ""}`);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to fetch featured stories");
    }
  }
);

// ✅ 2. Fetch Single Blog Detail
export const fetchBlogDetail = createAsyncThunk(
  "featuredStories/fetchBlogDetail",
  async (blogId, { rejectWithValue }) => {
    try {
      const response = await Api.getWithtoken(`admin/blog/${blogId}`);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to fetch blog detail");
    }
  }
);


// ✅ 3. Toggle Like for Blog
export const toggleBlogLike = createAsyncThunk(
  "featuredStories/toggleBlogLike",
  async (blogId, { rejectWithValue }) => {
    try {
      const response = await Api.postWithtoken(`blog-like/toggle-like/${blogId}`);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to toggle blog like");
    }
  }
);


const featuredBlogStorySlice = createSlice({
  name: "featuredStories",
  initialState: {
    stories: [],
    totalPages: 0,
    currentPage: 1,
    totalStories: 0,
    searchText: "",
    loading: false,              // ✅ List loading — keep this as-is
    error: null,
    blogDetail: null,            // ✅ Blog Detail object
    blogDetailLoading: false,    // ✅ Separate loading for detail
    blogDetailError: null,       // ✅ Separate error for detail
  },

  reducers: {
    setSearchText: (state, action) => {
      state.searchText = action.payload;
      state.currentPage = 1;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
  updateBlogLikeStatus: (state, action) => {
    const { blogId, likedByCurrentUser, totalLikes } = action.payload;
    if (state.blogDetail?.id === blogId) {
      state.blogDetail = {
        ...state.blogDetail,
        likedByCurrentUser,
        totalLikes,
      };
    }
  },

  },

  extraReducers: (builder) => {
    builder
      // 🔄 Featured Stories List
      .addCase(fetchFeaturedStories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchFeaturedStories.fulfilled, (state, action) => {
        state.loading = false;
        state.stories = action.payload.data || [];
        state.totalPages = action.payload.pagination?.totalPages || 0;
        state.currentPage = action.payload.pagination?.page || 1;
        state.totalStories = action.payload.pagination?.total || 0;
      })
      .addCase(fetchFeaturedStories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch featured stories";
      })

      // 🔄 Blog Detail
      .addCase(fetchBlogDetail.pending, (state) => {
        state.blogDetailLoading = true;
        state.blogDetailError = null;
      })
      .addCase(fetchBlogDetail.fulfilled, (state, action) => {
        state.blogDetailLoading = false;
        state.blogDetail = action.payload.data;
      })
      .addCase(fetchBlogDetail.rejected, (state, action) => {
        state.blogDetailLoading = false;
        state.blogDetailError = action.payload || "Failed to fetch blog detail";
      });
  },
});

export const { setSearchText, setCurrentPage,  updateBlogLikeStatus } = featuredBlogStorySlice.actions;
export default featuredBlogStorySlice.reducer;
