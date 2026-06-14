import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { userSelector } from "../../store/userSlice/userSlice";
import { useNavigate } from "react-router-dom";
import { setToken } from "../../store/TokenSlice/TokenSlice";
import styles from "./NavMenu.module.css";
import { userAPI } from "../../store/userSlice/userAPI";
export const NavMenu = () => {
  const user = useSelector(userSelector);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const URL = import.meta.env.VITE_URL;
  async function logOut() {
    await fetch(URL + "/clearCookie", {
      method: "GET",
      credentials: "include",
    });
    dispatch(setToken(""));
    navigate("/login");
    
  }
  return (
    <nav>
      <div className={styles.left}>
        <h2>{user?.name}</h2>
        <h4>{user?.email}</h4>
      </div>
      <button onClick={logOut}>LogOut</button>
    </nav>
  );
};
