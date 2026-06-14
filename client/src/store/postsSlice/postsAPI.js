import { createAsyncThunk } from "@reduxjs/toolkit";

export const postsAPI = createAsyncThunk("posts/postsAPI", async () => {
  const URL = import.meta.env.VITE_URL;

  const response = await fetch(`${URL}/posts`, {
    method: "GET",
    credentials: "include",
  });

  
  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }

  const result = await response.json();

  return result;
});
