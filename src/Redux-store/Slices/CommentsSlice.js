import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Api from "../../Apis/Api";

// 🧠 Thunk: Add main comment to a post
export const addComment = createAsyncThunk(
  "comments/addComment",
  async ({ postId, commentData }, { rejectWithValue }) => {
    try {
      const response = await Api.postWithtoken(`post-comment/add-comment/${postId}`, commentData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || "Something went wrong");
    }
  }
);

// 🧠 Thunk: Get comments for a post
export const getPostComments = createAsyncThunk(
  "comments/getPostComments",
  async (postId, { rejectWithValue }) => {
    try {
      const response = await Api.getWithtoken(`post/get-post-comments/${postId}`);
      return response;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || "Failed to fetch comments");
    }
  }
);

// 🧠 Thunk: Add reply to a comment
export const addReplyComment = createAsyncThunk(
  "comments/addReplyComment",
  async ({ postId, replyData }, { rejectWithValue }) => {
    try {
      const response = await Api.postWithtoken(`post-comment/add-comment/${postId}`, replyData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || "Failed to add reply");
    }
  }
);

// 🧠 Thunk: React to a comment (like/dislike)
export const reactToComment = createAsyncThunk(
  "comments/reactToComment",
  async ({ commentId, reaction }, { rejectWithValue }) => {
    try {
      const response = await Api.postWithtoken(
        `comment-reaction/react-comment/${commentId}`,
        { reaction }
      );
      return { commentId, reaction, data: response.data };
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message || "Failed to react to comment");
    }
  }
);

const CommentsSlice = createSlice({
  name: "comments",
  initialState: {
    // Comment state
    loading: false,
    error: null,
    success: false,
    comment: null,
    comments: [],
    commentsCount: 0,

    // Reply state
    replyLoading: false,
    replyError: null,
    replySuccess: false,
    replyComment: null,

    // Reaction state
    reactionLoading: false,
    reactionError: null,
    reactionSuccess: false,
  },
  reducers: {
    clearCommentStatus: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
      state.comment = null;
    },
    clearReplyCommentStatus: (state) => {
      state.replyLoading = false;
      state.replyError = null;
      state.replySuccess = false;
      state.replyComment = null;
    },
    clearReactionStatus: (state) => {
      state.reactionLoading = false;
      state.reactionError = null;
      state.reactionSuccess = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Add Comment
      .addCase(addComment.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(addComment.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.comment = action.payload;
      })
      .addCase(addComment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })

      // Get Comments
      .addCase(getPostComments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPostComments.fulfilled, (state, action) => {
        state.loading = false;
        state.comments = action.payload.data.comments;
        state.commentsCount = action.payload.data.commentsCount;
      })
      .addCase(getPostComments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add Reply
      .addCase(addReplyComment.pending, (state) => {
        state.replyLoading = true;
        state.replyError = null;
        state.replySuccess = false;
      })
      .addCase(addReplyComment.fulfilled, (state, action) => {
        state.replyLoading = false;
        state.replySuccess = true;
        state.replyComment = action.payload;
      })
      .addCase(addReplyComment.rejected, (state, action) => {
        state.replyLoading = false;
        state.replyError = action.payload;
        state.replySuccess = false;
      })

      // React to Comment
      .addCase(reactToComment.pending, (state) => {
        state.reactionLoading = true;
        state.reactionError = null;
        state.reactionSuccess = false;
      })
      // 🧠 Update reactToComment's fulfilled case
      .addCase(reactToComment.fulfilled, (state, action) => {
        state.reactionLoading = false;
        state.reactionSuccess = true;

        const { commentId, reaction, data } = action.payload;

        const updateCommentReaction = (comments) => {
          return comments.map(comment => {
            if (comment.id === commentId) {
              return {
                ...comment,
                likeCount: data.likeCount, // ✅ Server से fresh count
                dislikeCount: data.dislikeCount, // ✅ Server से fresh count
                userReaction: data.userReaction // "LIKE", "DISLIKE", or null
              };
            }

            // Recursively update replies
            if (comment.replies?.length > 0) {
              return { ...comment, replies: updateCommentReaction(comment.replies) };
            }

            return comment;
          });
        };

        state.comments = updateCommentReaction(state.comments);
      })
      .addCase(reactToComment.rejected, (state, action) => {
        state.reactionLoading = false;
        state.reactionError = action.payload;
        state.reactionSuccess = false;
      });
  },
});

export const {
  clearCommentStatus,
  clearReplyCommentStatus,
  clearReactionStatus
} = CommentsSlice.actions;

export default CommentsSlice.reducer;