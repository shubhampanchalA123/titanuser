import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../Apis/Api"; // Assuming this is your API utility

// Follow a user follow and unfollow using the same api
export const followUser = createAsyncThunk(
  "followerList/followUser",
  async (id, { rejectWithValue }) => {
    try {
      const response = await Api.postWithtoken(`follow/toggle-follow-user/${id}`);
      return response; // Assuming response contains { status, message, data }
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to follow user");
    }
  }
);

// Get follow counts
export const getFollowCounts = createAsyncThunk(
  "followerList/getFollowCounts",
  async (id, { rejectWithValue }) => {
    try {
      const response = await Api.getWithtoken(`follow/follow-count/${id}`);
      return response; // Assuming response contains { postCount, followerCount, followingCount }
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to fetch follow counts");
    }
  }
);

// Get followers list
export const getFollowers = createAsyncThunk(
  "followerList/getFollowers",
  async (id, { rejectWithValue }) => {
    try {
      const response = await Api.getWithtoken(`follow/followers/${id}`);
      return response.data; // Assuming response contains { followers: [] }
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to fetch followers");
    }
  }
);

// Get following list
export const getFollowing = createAsyncThunk(
  "followerList/getFollowing",
  async (id, { rejectWithValue }) => {
    try {
      const response = await Api.getWithtoken(`follow/following/${id}`);
      return response.data; // Assuming response contains { following: [] }
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to fetch following");
    }
  }
);

const followerListSlice = createSlice({
  name: "followerList",
  initialState: {
    followers: [], // List of followers
    following: [], // List of following
    followersCount: 0, // Total followers count
    followingCount: 0, // Total following count
    postCount: 0, // Total posts count
    loading: false, // Loading state for API calls
    error: null, // Error state for API calls
    followStatus: null, // Success/Failure status for follow/unfollow
  },
  reducers: {
    resetFollowStatus: (state) => {
      state.followStatus = null; // Reset follow/unfollow status
    },
  },
  extraReducers: (builder) => {
    // Follow User
    builder
      .addCase(followUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.followStatus = null;
      })
      .addCase(followUser.fulfilled, (state, action) => {
        state.loading = false;
        state.followStatus = action.payload?.message
      })
      .addCase(followUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.followStatus = "failed";
      });

    // Get Follow Counts
    builder
      .addCase(getFollowCounts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFollowCounts.fulfilled, (state, action) => {
        state.loading = false;
        state.postCount = parseInt(action.payload?.postCount) || 0;
        state.followersCount = parseInt(action.payload?.followerCount) || 0;
        state.followingCount = parseInt(action.payload?.followingCount) || 0;
      })
      .addCase(getFollowCounts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Get Followers
    builder
      .addCase(getFollowers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFollowers.fulfilled, (state, action) => {
        state.loading = false;
        state.followers = action.payload || [];
      })
      .addCase(getFollowers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Get Following
    builder
      .addCase(getFollowing.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFollowing.fulfilled, (state, action) => {
        state.loading = false;
        state.following = action.payload || [];
      })
      .addCase(getFollowing.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetFollowStatus } = followerListSlice.actions;
export default followerListSlice.reducer;