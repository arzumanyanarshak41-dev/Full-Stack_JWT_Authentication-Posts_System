import React, { useEffect, useState } from "react";
import styles from "./HomePage.module.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { postsSelector, setPosts } from "../../store/postsSlice/postsSlice";
import { postsAPI } from "../../store/postsSlice/postsAPI";
import { setToken, tokenSelector } from "../../store/TokenSlice/TokenSlice";
import { userAPI } from "../../store/userSlice/userAPI";
import { userSelector } from "../../store/userSlice/userSlice";
export const HomePage = () => {
  const user = useSelector(userSelector);
  const posts = useSelector(postsSelector) || [];
  const dispatch = useDispatch();
  const at = useSelector(tokenSelector);
  const [file, setFile] = useState(null);
  const navigate = useNavigate();
  const URL_API = import.meta.env.VITE_URL;

  useEffect(() => {
    dispatch(postsAPI());
  }, []);
  
  async function onSub(e) {
    e.preventDefault();
    const form = new FormData();
    form.append("title", e.target.title.value.trim());
    form.append("image", file);
    const response = await fetch(URL_API + "/posts", {
      method: "POST",
      headers: {
        authorization: `Bearer ${at}`,
      },
      body: form,
    });
    const result = await response.json();

    if (!response.ok) {
      const res = await fetch(URL_API + "/getAccess", {
        method: "GET",
        credentials: "include",
      });
      const newAccToken = await res.json();
      if (!res.ok) {
        dispatch(setToken(""));
        navigate("/login");
      }
      const newToken = newAccToken.accessToken;
      await dispatch(setToken(newToken));
      const retryResponse = await fetch(URL_API + "/posts", {
        method: "POST",
        headers: {
          authorization: `Bearer ${newToken}`,
        },
        body: form,
      });
      if (retryResponse.ok) {
        const newPost = await retryResponse.json();
        dispatch(postsAPI());
      }
    } else {
      dispatch(postsAPI());
    }
    e.target.reset();
  }
  function moveToPost() {}
  return (
    <div className={styles.wrapper}>
      <form className={styles.form} onSubmit={onSub}>
        <input
          name="title"
          placeholder="Title"
          className={styles.input}
          required
        />
        {file ? (
          <img
            src={URL.createObjectURL(file)}
            alt=""
            className={styles.choosenImage}
          />
        ) : (
          <label htmlFor="image">Choose Image</label>
        )}
        <input
          type="file"
          name="file"
          id="image"
          onChange={(e) => setFile(e.target.files[0])}
          required
        />
        <button className={styles.button}>Post</button>
      </form>

      <div className={styles.feed}>
        {posts?.map((post, i) => (
          <div
            key={i}
            className={styles.card}
            onClick={() =>
              navigate("/home/post", {
                state: { postId: post._id, user: user },
              })
            }
          >
            <div className={styles.user}>
              <div className={styles.avatar}></div>
              <div>
                <h4>{post?.userId?.name}</h4>
              </div>
            </div>

            <p className={styles.title}>{post?.title}</p>
            <img src={post?.image} className={styles.userPostImage} />
            <div className={styles.actions}>
              <span>👁 {post?.viewCount}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
