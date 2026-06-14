import { createSlice } from "@reduxjs/toolkit";
import { userAPI } from "./userAPI";

const userSlice = createSlice({
  name: "user",
  initialState: null,
  reducers: {
    setUser(state, { payload }) {
      return payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(userAPI.fulfilled, (state, { payload }) => {
        return payload;
      })
      .addCase(userAPI.rejected, () => {
        console.error("Cannot Find User");
        return null;
      });
  },
});

export const userSelector = (state) => state.user;
export const userReducer = userSlice.reducer;
export const { setUser } = userSlice.actions;
