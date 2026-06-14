import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Register.module.css";

export const Register = () => {
  const URL = import.meta.env.VITE_URL;
  const navigate = useNavigate();
  async function onSub(e) {
    e.preventDefault();
    const user = {
      name: e.target.name.value.trim(),
      email: e.target.email.value.trim(),
      password: e.target.password.value.trim(),
    };
    
    const response = await fetch(URL + "/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });
    if (response.ok) {
      navigate("/login");
    } else {
      alert("Try Again");
    }

    e.target.reset();
  }
  return (
    <div className={styles.wrapper}>
      <form className={styles.form} onSubmit={onSub}>
        <h2 className={styles.title}>Register</h2>

        <input
          className={styles.input}
          type="text"
          name="name"
          placeholder="Name"
        />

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
          Create account
        </button>
      </form>
    </div>
  );
};
