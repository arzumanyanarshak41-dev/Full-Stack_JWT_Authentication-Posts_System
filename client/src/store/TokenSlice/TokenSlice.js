import { createSlice } from "@reduxjs/toolkit";

export const TokenSlice = createSlice({
  name: "at",
  initialState: "",
  reducers: {
    setToken(state, { payload }) {
      return payload;
    },
  },
});

export const tokenSelector = (state) => state.at;

export const atReducer = TokenSlice.reducer;

export const { setToken } = TokenSlice.actions;
