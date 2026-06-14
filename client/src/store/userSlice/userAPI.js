import { createAsyncThunk } from "@reduxjs/toolkit";
import { setToken } from "../TokenSlice/TokenSlice";

export const userAPI = createAsyncThunk(
  "user/userAPI",
  async (arg, thunkAPI) => {
    const URL = import.meta.env.VITE_URL;
    const response = await fetch(URL + "/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(arg),
    });

    if (!response.ok) {
      alert("Login Failed");
    }
    
    const result = await response.json();

    thunkAPI.dispatch(setToken(result.accessToken));
    const res = await fetch(URL + "/getUser", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        authorization: result.accessToken,
      },
    });
    const user = await res.json();
    console.log(user);
    return user;
  },
);
