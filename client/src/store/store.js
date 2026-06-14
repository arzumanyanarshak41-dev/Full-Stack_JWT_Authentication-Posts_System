import { configureStore } from "@reduxjs/toolkit";
import { atReducer } from "./TokenSlice/TokenSlice";
import { postsReducer } from "./postsSlice/postsSlice";
import { userReducer } from "./userSlice/userSlice";

export const store = configureStore({
  
  reducer: {
    at: atReducer,
    posts: postsReducer,
    user: userReducer,
  },

});
