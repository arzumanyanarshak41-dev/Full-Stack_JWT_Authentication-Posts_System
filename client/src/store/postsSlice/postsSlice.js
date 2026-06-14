import { createSlice } from "@reduxjs/toolkit";
import { postsAPI } from "./postsAPI";

export const postsSlice = createSlice({
  name: "posts",
  initialState: [],
  reducers: {
    setPosts(state, { payload }) {
      return [...state, payload];
    },
  },
  
  extraReducers: (builder) => {
    builder
      .addCase(postsAPI.fulfilled, (state, { payload }) => {
        return payload;
      })
      .addCase(postsAPI.pending, (state, { payload }) => {
        console.log("pending");
      })
      .addCase(postsAPI.rejected, (state, { payload }) => {
        console.log("rejected");
      });
  },
});
export const postsSelector = (state) => state.posts;
export const postsReducer = postsSlice.reducer;
export const { setPosts } = postsSlice.actions;
