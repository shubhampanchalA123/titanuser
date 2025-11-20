import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../Apis/Api";

// Async thunk for creating a post
export const createPost = createAsyncThunk(
  "postCreation/createPost",
  async (postData, { rejectWithValue }) => {
    try {
      const response = await Api.postWithtoken("post/add-post", postData);
      return response; // Assuming server returns the created post data
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Failed to create post"
      );
    }
  }
);

const postCreationSlice = createSlice({
  name: "postCreation",
  initialState: {
    post: null, // Stores the newly created post
    loading: false,
    error: null,
    success: false,
    message: null,
  },
  reducers: {
    resetPostCreation: (state) => {
      state.post = null;
      state.loading = false;
      state.error = null;
      state.success = false;
      state.message = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createPost.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.loading = false;
        state.post = action.payload; // Store the created post
        state.success = true;
        state.message = action.payload.message || "Post created successfully";
      })
      .addCase(createPost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to create post";
        state.success = false;
      });
  },
});

// Export actions
export const { resetPostCreation } = postCreationSlice.actions;

// Export reducer
export default postCreationSlice.reducer;