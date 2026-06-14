import React from "react";
import { Route, Routes } from "react-router-dom";
import { Register } from "../Components/Register/Register";
import { Login } from "../Components/Login/Login";
import { HomePage } from "../Components/HomePage/HomePage";
import { Layout } from "./Layout";
import { PostPage } from "../Components/PostPage/PostPage";

export const AppRouter = () => {
  return (

    <Routes>
      <Route path="/" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="post" element={<PostPage />} />
      </Route>
    </Routes>
    
  );
};
