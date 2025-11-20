import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  searchContext: "all-posts",
  searchText: "",
  selectedDomainId: "",
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    setSearchContext: (state, action) => {
      state.searchContext = action.payload;
    },
    setSearchText: (state, action) => {
      state.searchText = action.payload;
    },
    setSelectedDomainId: (state, action) => {
      state.selectedDomainId = action.payload; // ✅ New reducer
    },
  },
});

export const {
  setSearchContext,
  setSearchText,
  setSelectedDomainId, // ✅ export new action
} = searchSlice.actions;

export default searchSlice.reducer;
