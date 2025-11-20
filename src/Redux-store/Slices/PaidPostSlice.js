// 📁 Redux-store/Slices/PaidPostSlice.js

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  ideaForm: {
    domainId: "",
    postId: null,       // ✅ New field (post ko identify karne ke liye)
    postTitle: "",
    description: "",
    postMedia: [],
    postType: "NORMALPOST",
    postPrice: 0,        // ✅ New field
    postPlanId: null,    // ✅ New field (ID of the selected plan)
  },
  targetingForm: {
    targetAgeGroup: "",
    targetLocations: "",
    targetAudience: [],
    isExpertOnly: false,
    postDurationDays: 7,
    price: 0,
  },
  paymentForm: {
    token: "",
    paymentStatus: "pending",
    transactionId: "",
  },
};

const paidPostSlice = createSlice({
  name: "paidPost",
  initialState,
  reducers: {
    // ✅ Step 1: Store Idea Form Data (ab postId bhi aa jayega)
    setIdeaForm: (state, action) => {
      state.ideaForm = {
        ...state.ideaForm,
        ...action.payload, // e.g., { postId, postType, postPrice, postPlanId }
      };
    },

    // ✅ Step 2: Store Targeting Info
    setTargetingForm: (state, action) => {
      state.targetingForm = {
        ...state.targetingForm,
        ...action.payload,
      };
    },

    // ✅ Step 3: Store Payment Info
    setPaymentForm: (state, action) => {
      state.paymentForm = {
        ...state.paymentForm,
        ...action.payload,
      };
    },

    // ✅ Reset all data
    resetPaidPost: () => initialState,
  },
});

export const {
  setIdeaForm,
  setTargetingForm,
  setPaymentForm,
  resetPaidPost,
} = paidPostSlice.actions;

export default paidPostSlice.reducer;
