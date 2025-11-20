import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../Apis/Api";

// ✅ Rename: fetchPosts → fetchRarePosts
export const fetchRarePosts = createAsyncThunk(      
  "posts/fetchRarePosts",
  async ({ page = 1, limit = 20, searchText = "", domainId = "" }, { rejectWithValue }) => {
    try {
      let url = `post/get-rare-ideas-posts?page=${page}&limit=${limit}`;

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

export const fetchPostById = createAsyncThunk(
  "posts/fetchPostById",
  async (postId, { rejectWithValue }) => {
    try {
      const url = `post/get-post/${postId}`;
      const response = await Api.getWithtoken(url);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || "API failed");
    }
  }
);

const postSlice = createSlice({
  name: "posts",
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
    selectedPost: null,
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
    updateFollowStatus: (state, action) => {
      const { userId, followedByCurrentUser } = action.payload;
      state.posts = state.posts.map((post) =>
        post.user.id === userId
          ? { ...post, user: { ...post.user, followedByCurrentUser } }
          : post
      );

      if (state.selectedPost?.user?.id === userId) {
        state.selectedPost = {
          ...state.selectedPost,
          user: {
            ...state.selectedPost.user,
            followedByCurrentUser,
          },
        };
      }
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchRarePosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRarePosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = [...state.posts, ...action.payload.data];
        state.totalPosts = action.payload.pagination?.total || 0;
        state.page = action.payload.pagination?.page || 1;
        state.status = action.payload.status;
        state.message = action.payload.message;
      })
      .addCase(fetchRarePosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Fetch failed";
      })
      .addCase(fetchPostById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPostById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedPost = action.payload.data;
        state.status = action.payload.status;
        state.message = action.payload.message;
      })
      .addCase(fetchPostById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Fetch failed";
        state.selectedPost = null;
      });
  },
});

// ✅ Export actions and reducer
export const { setPage, setSearchText, clearOldPosts, resetPosts, updateFollowStatus } = postSlice.actions;
export default postSlice.reducer;
