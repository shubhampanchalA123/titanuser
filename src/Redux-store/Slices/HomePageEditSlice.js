import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../Apis/Api";

export const fetchHomeEditData = createAsyncThunk(
  "homeEdit/fetchData",
  async (_, { rejectWithValue }) => {
    try {
      const response = await Api.get("banner/active-banner?bannerType=HOME");
      console.log("response", response);
      return response.data; 
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to fetch home edit data");
    }
  }
);

const homeEditSlice = createSlice({
  name: "homeEdit",
  initialState: {
    data: {}, 
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHomeEditData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchHomeEditData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload; 
      })
      .addCase(fetchHomeEditData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default homeEditSlice.reducer;