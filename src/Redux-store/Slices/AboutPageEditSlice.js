import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../Apis/Api";

// Thunk to fetch About page banner
export const fetchAboutPageData = createAsyncThunk(
  "aboutPage/fetchData",
  async (_, { rejectWithValue }) => {
    try {
      const response = await Api.get("banner/active-banner?bannerType=ABOUT");
      console.log("About Page response", response);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to fetch about page data");
    }
  }
);

const aboutPageSlice = createSlice({
  name: "aboutPage",
  initialState: {
    data: {},
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAboutPageData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAboutPageData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchAboutPageData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default aboutPageSlice.reducer;
