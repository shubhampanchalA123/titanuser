import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  open: false,
  messages: [
    { id: 1, text: "Hello! How can we help you today? 👋", sender: "bot" }
  ],
  input: "",
  selectedImages: []
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    toggleChat(state) {
      state.open = !state.open;
    },
    setInput(state, action) {
      state.input = action.payload;
    },
    addMessage(state, action) {
      state.messages.push(action.payload);
    },
    addImageMessages(state, action) {
      state.messages.push(...action.payload);
    },
    setSelectedImages(state, action) {
      state.selectedImages = action.payload;
    },
    removeSelectedImage(state, action) {
      state.selectedImages = state.selectedImages.filter(
        (img) => img.id !== action.payload
      );
    }
  }
});

export const {
  toggleChat,
  setInput,
  addMessage,
  addImageMessages,
  setSelectedImages,
  removeSelectedImage
} = chatSlice.actions;

export default chatSlice.reducer;