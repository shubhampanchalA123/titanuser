import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../Apis/Api";

// GET Rating API
export const fetchPostRating = createAsyncThunk(
  "rating/fetchPostRating",
  async (postId, thunkAPI) => {
    try {
      const response = await Api.getWithtoken(`post/get-post-rating/${postId}`);
      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

// POST Rating API
export const submitPostRating = createAsyncThunk(
  "rating/submitPostRating",
  async ({ postId, ratingData }, thunkAPI) => {
    try {
      const response = await Api.postWithtoken(`post-rating/rating/${postId}`, ratingData);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

const ratingSlice = createSlice({
  name: "rating",
  initialState: {
    ratingInfo: null,
    isLoading: false,
    error: null,
    isSubmitting: false,
    submitSuccess: false,
  },
  reducers: {
    resetSubmitStatus: (state) => {
      state.submitSuccess = false;
      state.error = null;
    },
    resetRatingInfo: (state) => {
    state.ratingInfo = null;
    state.error = null;
    state.submitSuccess = false;
  },
  },
  extraReducers: (builder) => {
    builder
      // GET Rating
      .addCase(fetchPostRating.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPostRating.fulfilled, (state, action) => {
        state.isLoading = false;
        state.ratingInfo = action.payload.data;
      })
      .addCase(fetchPostRating.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // POST Rating
      .addCase(submitPostRating.pending, (state) => {
        state.isSubmitting = true;
        state.submitSuccess = false;
        state.error = null;
      })
      .addCase(submitPostRating.fulfilled, (state, action) => {
        state.isSubmitting = false;
        state.submitSuccess = true;
      })
      .addCase(submitPostRating.rejected, (state, action) => {
        state.isSubmitting = false;
        state.submitSuccess = false;
        state.error = action.payload;
      });
  },
});

export const { resetSubmitStatus ,resetRatingInfo} = ratingSlice.actions;
export default ratingSlice.reducer;
