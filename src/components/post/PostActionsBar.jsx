import React, { useContext, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AuthContext } from "../../context/AuthContext";
import { toast, Slide } from "react-toastify";
import api from "../../services/api";
import { ClipLoader } from "react-spinners";
import { da } from "zod/v4/locales";

export default function PostActionsBar({ post }) {
  const { userID } = useContext(AuthContext);

  const [liked, setLiked] = useState(post.likes?.includes(userID) || false);

  const queryClient = useQueryClient();

  function handleToggleLike() {
    return api.put(
      `/posts/${post._id}/like`,
      {},
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
  }

  const { mutate, isPending } = useMutation({
    mutationFn: handleToggleLike,
    onSuccess: (data) => {
      queryClient
        .invalidateQueries({
          queryKey: ["GetPosts"],
        })
        .then(() => {
          if (data.data.data.liked) {
            toast.success("Liked", {
              position: "bottom-right",
              autoClose: 3000,
              theme: "colored",
              transition: Slide,
            });
          } else {
            toast.success("Disliked", {
              position: "bottom-right",
              autoClose: 3000,
              theme: "colored",
              transition: Slide,
            });
          }
        });
    },
  });

  return (
    <>
      <div
        className="d-flex justify-content-between mb-2"
        style={{ color: "#0f172a" }}
      >
        <div className="d-flex gap-4">
          <button
            onClick={() => {
              setLiked(!liked);
              mutate();
            }}
            disabled={isPending}
          >
            {isPending ? (
              <ClipLoader size={20} />
            ) : (
              <i
                className={`bi fs-4 ${
                  liked ? "bi-heart-fill text-danger" : "bi-heart"
                }`}
                style={{ cursor: "pointer" }}
              ></i>
            )}
          </button>
          <i className="bi bi-chat fs-4" style={{ cursor: "pointer" }}></i>
        </div>
        <i
          className={`bi ${
            post.bookmarked ? "bi-bookmark-fill text-warning" : "bi-bookmark"
          } fs-4`}
          style={{ cursor: "pointer" }}
        ></i>
      </div>

      <div className="d-flex gap-2">
        {post.likesCount > 0 && (
          <div
            className="fw-bold mb-1"
            style={{ fontSize: "0.95rem", color: "#0f172a" }}
          >
            {post.likesCount} {post.likesCount === 1 ? "like" : "likes"}
          </div>
        )}

        {post.commentsCount > 0 && (
          <div
            className="fw-bold mb-1"
            style={{ fontSize: "0.95rem", color: "#0f172a" }}
          >
            {post.commentsCount}{" "}
            {post.commentsCount === 1 ? "comment" : "comments"}
          </div>
        )}
      </div>
    </>
  );
}
