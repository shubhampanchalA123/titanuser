import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../Apis/Api";

/* ============================================================
   1) FETCH ABOUT PAGE BANNER
============================================================ */
export const fetchAboutPageData = createAsyncThunk(
  "aboutPage/fetchData",
  async (_, { rejectWithValue }) => {
    try {
      const response = await Api.get("banner/active-banner?bannerType=ABOUT");
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to fetch about page data"
      );
    }
  }
);

/* ============================================================
   2) FETCH ALL TEAM MEMBERS (USER SIDE)
============================================================ */
export const fetchAboutTeams = createAsyncThunk(
  "aboutPage/fetchTeams",
  async (_, { rejectWithValue }) => {
    try {
      const response = await Api.get("admin/fetchteams");
      return response.data; // backend returns data array
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch team members"
      );
    }
  }
);

/* ============================================================
   3) FETCH VIDEOS (USER SIDE)
============================================================ */
export const fetchAboutVideos = createAsyncThunk(
  "aboutPage/fetchVideos",
  async (_, { rejectWithValue }) => {
    try {
      const response = await Api.get("admin/fetchvideo");
      return response.data; // backend returns data array
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch videos"
      );
    }
  }
);

/* ============================================================
   SLICE
============================================================ */
const aboutPageSlice = createSlice({
  name: "aboutPage",
  initialState: {
    data: {},
    teams: [],
    videos: [],        // ⭐ NEW
    loading: false,
    error: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder
      /* -------- ABOUT PAGE DATA -------- */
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
      })

      /* -------- TEAM FETCH -------- */
      .addCase(fetchAboutTeams.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAboutTeams.fulfilled, (state, action) => {
        state.loading = false;
        state.teams = action.payload;
      })
      .addCase(fetchAboutTeams.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      /* -------- VIDEO FETCH -------- */
      .addCase(fetchAboutVideos.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAboutVideos.fulfilled, (state, action) => {
        state.loading = false;
        state.videos = action.payload;
      })
      .addCase(fetchAboutVideos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default aboutPageSlice.reducer;
