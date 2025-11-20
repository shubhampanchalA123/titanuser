import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../Apis/Api";

// ✅ Fetch My Posts (with pagination and search)
export const fetchMyPosts = createAsyncThunk(
  "myPosts/fetchMyPosts",
  async (
    { page = 1, limit = 20, searchText = "", postType = "NORMALPOST" },
    { rejectWithValue }
  ) => {
    try {
      const url = `post/get-myPosts?postType=${postType}&page=${page}&limit=${limit}${
        searchText ? `&searchText=${encodeURIComponent(searchText.toLowerCase())}` : ""
      }`;
      const response = await Api.getWithtoken(url);
      return { ...response, postType };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || "API failed");
    }
  }
);

// ✅ Fetch User Posts (with pagination and search)
export const fetchUserPosts = createAsyncThunk(
  "myPosts/fetchUserPosts",
  async (
    { userId, page = 1, limit = 20, searchText = "", postType = "NORMALPOST" },
    { rejectWithValue }
  ) => {
    try {
      const url = `post/get-userPosts/${userId}?postType=${postType}&page=${page}&limit=${limit}${
        searchText ? `&searchText=${encodeURIComponent(searchText.toLowerCase())}` : ""
      }`;
      const response = await Api.getWithtoken(url);
      return { ...response, postType, userId };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || "API failed");
    }
  }
);

// ✅ Delete Post
export const deletePost = createAsyncThunk(
  "myPosts/deletePost",
  async ({ postId }, { rejectWithValue }) => {
    try {
      const response = await Api.deleteWithtoken(`post/delete/${postId}`);
      return { postId, ...response };
    } catch (error) {
      return rejectWithValue({
        postId,
        message: error.response?.data?.message || error.message || "Delete failed",
      });
    }
  }
);


// ✅ Archive Post (PATCH request)
export const archivePost = createAsyncThunk(
  "myPosts/archivePost",
  async ({ postId }, { rejectWithValue }) => {
    try {
      const response = await Api.patchWithtoken(`post/toggle-archive/${postId}`);
      return { postId, ...response };
    } catch (error) {
      return rejectWithValue({
        postId,
        message: error.response?.data?.message || error.message || "Archive failed",
      });
    }
  }
);

const myPostsSlice = createSlice({
  name: "myPosts",
  initialState: {
    // My Posts Data
    posts: [],
    totalPosts: 0,
    page: 1,
    limit: 20,
    searchText: "",
    postType: null,
    
    // User Posts Data (separate storage)
    userPosts: [],
    userTotalPosts: 0,
    userPage: 1,
    userLimit: 20,
    userSearchText: "",
    userPostType: null,
    userId: null,
    
    // Common states
    loading: false,
    userPostsLoading: false,
    error: null,
    userPostsError: null,
    status: null,
    message: null,
    deletingPostIds: [],
  },

  reducers: {
    setPage: (state, action) => {
      state.page = action.payload;
    },
    setUserPage: (state, action) => {
      state.userPage = action.payload;
    },
    setSearchText: (state, action) => {
      state.searchText = action.payload;
      state.page = 1;
      state.posts = [];
    },
    setUserSearchText: (state, action) => {
      state.userSearchText = action.payload;
      state.userPage = 1;
      state.userPosts = [];
    },
    resetPosts: (state) => {
      state.posts = [];
      state.page = 1;
      state.totalPosts = 0;
      state.postType = null;
      state.deletingPostIds = [];
      state.status = null;
      state.message = null;
      state.error = null;
    },
    resetUserPosts: (state) => {
      state.userPosts = [];
      state.userPage = 1;
      state.userTotalPosts = 0;
      state.userPostType = null;
      state.userId = null;
      state.userPostsError = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // My Posts Cases
      .addCase(fetchMyPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyPosts.fulfilled, (state, action) => {
        state.loading = false;
        const { data, pagination, postType } = action.payload;

        if (state.postType !== postType) {
          state.posts = [];
          state.page = 1;
          state.totalPosts = 0;
          state.postType = postType;
        }

        const existingIds = new Set(state.posts.map((post) => post.id));
        const newPosts = data.filter((post) => !existingIds.has(post.id));

        if (pagination?.page === 1) {
          state.posts = data;
        } else {
          state.posts = [...state.posts, ...newPosts];
        }

        state.totalPosts = pagination?.total || 0;
        state.page = pagination?.page || 1;
        state.status = action.payload.status;
        state.message = action.payload.message;
      })
      .addCase(fetchMyPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Fetch failed";
      })

      // User Posts Cases
      .addCase(fetchUserPosts.pending, (state) => {
        state.userPostsLoading = true;
        state.userPostsError = null;
      })
      .addCase(fetchUserPosts.fulfilled, (state, action) => {
        state.userPostsLoading = false;
        const { data, pagination, postType, userId } = action.payload;

        // Reset if userId or postType changed
        if (state.userId !== userId || state.userPostType !== postType) {
          state.userPosts = [];
          state.userPage = 1;
          state.userTotalPosts = 0;
          state.userPostType = postType;
          state.userId = userId;
        }

        const existingIds = new Set(state.userPosts.map((post) => post.id));
        const newPosts = data.filter((post) => !existingIds.has(post.id));

        if (pagination?.page === 1) {
          state.userPosts = data;
        } else {
          state.userPosts = [...state.userPosts, ...newPosts];
        }

        state.userTotalPosts = pagination?.total || 0;
        state.userPage = pagination?.page || 1;
        state.status = action.payload.status;
        state.message = action.payload.message;
      })
      .addCase(fetchUserPosts.rejected, (state, action) => {
        state.userPostsLoading = false;
        state.userPostsError = action.payload || "Fetch failed";
      })

      // Common Cases (Delete/Archive affect both my posts and user posts)
      .addCase(deletePost.pending, (state, action) => {
        const { postId } = action.meta.arg;
        state.deletingPostIds.push(postId);
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        const { postId } = action.payload;
        state.deletingPostIds = state.deletingPostIds.filter((id) => id !== postId);
        
        // Remove from both my posts and user posts
        state.posts = state.posts.filter((post) => post.id !== postId);
        state.userPosts = state.userPosts.filter((post) => post.id !== postId);
        
        // Update counts
        state.totalPosts = Math.max(0, state.totalPosts - 1);
        state.userTotalPosts = Math.max(0, state.userTotalPosts - 1);
        
        state.status = action.payload.status;
        state.message = action.payload.message || "Post deleted successfully";
      })
      .addCase(deletePost.rejected, (state, action) => {
        const { postId, message } = action.payload || {};
        state.deletingPostIds = state.deletingPostIds.filter((id) => id !== postId);
        state.error = message || "Delete failed";
      });
  },
});

export const { 
  setPage, 
  setUserPage,
  setSearchText,
  setUserSearchText,
  resetPosts,
  resetUserPosts 
} = myPostsSlice.actions;
export default myPostsSlice.reducer;