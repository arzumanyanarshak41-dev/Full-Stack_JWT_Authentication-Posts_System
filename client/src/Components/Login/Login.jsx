import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setToken } from "../../store/TokenSlice/TokenSlice";
import styles from "./Login.module.css";
import { userSelector } from "../../store/userSlice/userSlice";
import { userAPI } from "../../store/userSlice/userAPI";

export const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(userSelector);
  console.log(user);
  async function onSub(e) {
    e.preventDefault();
    const logedUser = {
      email: e.target.email.value.trim(),
      password: e.target.password.value.trim(),
    };
    const resultAction = await dispatch(userAPI(logedUser));
    const user = resultAction.payload;
    navigate("/home");
    // navigate("/home", { state: user });
    e.target.reset();
  }
  return (
    <div className={styles.wrapper}>
      <form className={styles.form} onSubmit={onSub}>
        <h2 className={styles.title}>Login</h2>

        <input
          className={styles.input}
          type="email"
          name="email"
          placeholder="Email"
        />

        <input
          className={styles.input}
          type="password"
          name="password"
          placeholder="Password"
        />

        <button className={styles.button} type="submit">
          Sign in
        </button>
      </form>
    </div>
  );
};
