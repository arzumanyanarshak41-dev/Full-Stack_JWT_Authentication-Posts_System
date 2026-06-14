import React, { useState } from "react";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styles from "./PostPage.module.css";
export const PostPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [post, setPost] = useState({});
  const URL_API = import.meta.env.VITE_URL;
  useEffect(() => {
    async function getPost(id) {
      const response = await fetch(`${URL_API}/posts/${id}`);
      const result = await response.json();
      if (result) {
        const newCount = result.viewCount + 1;
        try {
          await fetch(`${URL_API}/posts/${id}`, {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ viewCount: newCount }),
          });
        } catch {
          navigate("/home", { state: location.state.user });
        }
        setPost(result);
      } else {
        navigate("/home", { state: location.state.user });
      }
    }
    getPost(location.state.postId);
  }, []);
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.user}>
          <div className={styles.avatar}></div>
          <h4>{post.userId?.name}</h4>
        </div>

        <h2 className={styles.title}>{post.title}</h2>

        <img src={post.image} className={styles.image} />

        <div className={styles.actions}>
          <span>👁 {post.viewCount + 1}</span>
        </div>
        <button className={styles.back} onClick={() => navigate("/home")}>
          ← Back
        </button>
      </div>
    </div>
  );
};
