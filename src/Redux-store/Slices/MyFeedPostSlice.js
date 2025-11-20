import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../Apis/Api";

// Async Thunk for fetching posts
export const fetchMyFeedPosts = createAsyncThunk(
  "myFeedPosts/fetchMyFeedPosts",
  async ({ page = 1, limit = 20, searchText = "", domainId = "" }, { rejectWithValue }) => {
    try {
      let url = `post/get-myFeed-posts?page=${page}&limit=${limit}`;

      if (searchText) {
        url += `&searchText=${encodeURIComponent(searchText)}`;
      }

      if (domainId) {
        url += `&domainId=${domainId}`;
      }

      const response = await Api.getWithtoken(url);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || "API failed");
    }
  }
);

const myFeedPostSlice = createSlice({
  name: "myFeedPosts",
  initialState: {
    posts: [],
    totalPosts: 0,
    page: 1,
    limit: 20,
    searchText: "",
    loading: false,
    error: null,
    status: null,
    message: null,
  },
  reducers: {
    setPage: (state, action) => {
      state.page = action.payload;
    },
    setSearchText: (state, action) => {
      state.searchText = action.payload;
      state.page = 1;
    },
    clearOldPosts: (state) => {
      if (state.posts.length > 100) {
        state.posts = state.posts.slice(-80); // Keep last 80 posts
      }
    },
    resetPosts: (state) => {
          state.posts = [];
          state.page = 1;
          state.totalPosts = 0;
        },
    // ✅ Follow status update reducer
    updateFollowStatus: (state, action) => {
      const { userId, followedByCurrentUser } = action.payload;
      state.posts = state.posts.map((post) => {
        if (post.user.id === userId) {
          return {
            ...post,
            user: {
              ...post.user,
              followedByCurrentUser,
            },
          };
        }
        return post;
      });
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyFeedPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyFeedPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = [...state.posts, ...action.payload.data];
        state.totalPosts = action.payload.pagination?.total || 0;
        state.page = action.payload.pagination?.page || 1;
        state.status = action.payload.status;
        state.message = action.payload.message;
      })
      .addCase(fetchMyFeedPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Fetch failed";
      });
  },
});

// ✅ Export actions
export const {
  setPage,
  setSearchText,
  clearOldPosts,
  updateFollowStatus,
  resetPosts
} = myFeedPostSlice.actions;

// ✅ Export reducer
export default myFeedPostSlice.reducer;
