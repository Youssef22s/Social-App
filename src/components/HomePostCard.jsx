import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { MdDelete, MdEdit } from "react-icons/md";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast, Slide } from "react-toastify";
import Button from "./Button";
import AddCommentInput from "./AddCommentInput";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";
import PostImage from "./post/PostImage";
import PostActionsBar from "./post/PostActionsBar";
import PostTopComment from "./post/PostTopComment";
import { ClipLoader } from "react-spinners";

export default function HomePostCard({ post, queryKey }) {
  const { userID } = useContext(AuthContext);
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(post.body);
  const isMyPost = userID === post.user._id;

  function handleDeletePost() {
    return api.delete(`https://route-posts.routemisr.com/posts/${post._id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
  }

  const { mutate: handleDeleteMutation, isPending } = useMutation({
    mutationFn: handleDeletePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["GetPosts"] }).then(() => {
        toast.success("Post Deleted Successfully", {
          position: "bottom-right",
          autoClose: 3000,
          theme: "colored",
          transition: Slide,
        });
      });
    },
  });

  function handleEditMyPost() {
    return api.put(
      `/posts/${post._id}`,
      { body: editedContent },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
  }

  const { mutate: editMutate, isPending: isEditPending } = useMutation({
    mutationFn: handleEditMyPost,
    onSuccess: () => {
      setIsEditing(false);
      queryClient
        .invalidateQueries({
          queryKey: ["GetPosts"],
        })
        .then(() => {
          toast.success("Post Updated Successfully", {
            position: "bottom-right",
            autoClose: 3000,
            theme: "colored",
            transition: Slide,
          });
        });
    },
  });

  return (
    <div
      className="mb-5 shadow-sm bg-white"
      style={{
        borderRadius: "1rem",
        border: "1px solid rgba(0,0,0,0.04)",
        overflow: "hidden",
      }}
    >
      <div className="d-flex justify-content-between align-items-center px-4 py-3">
        <div className="d-flex gap-2">
          <img
            src={post.user.photo}
            alt={post.user.name}
            className="rounded-circle shadow-sm"
            style={{
              width: "38px",
              height: "38px",
              objectFit: "cover",
              border: "2px solid #f8fafc",
            }}
          />

          <div>
            <div>
              <span
                className="fw-bold me-2"
                style={{ fontSize: "0.9rem", color: "#0f172a" }}
              >
                {post.user.username}
              </span>
            </div>

            <div className="text-muted" style={{ fontSize: "0.7rem" }}>
              {new Date(post.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>

        <div className="d-flex align-items-center gap-3">
          {isMyPost && (
            <>
              <Button
                onClick={() => setIsEditing(true)}
                variant="light"
                className="border"
              >
                <MdEdit size={20} />
              </Button>
              <Button
                disabled={isPending}
                onClick={handleDeleteMutation}
                variant="light"
                className="border text-danger"
              >
                <MdDelete size={20} />
              </Button>
            </>
          )}

          <Link
            to={`/PostDetails/${post._id}`}
            style={{ textDecoration: "none" }}
          >
            <Button variant="secondary">View Details</Button>
          </Link>
        </div>
      </div>

      <PostImage image={post.image} />

      <div className="px-4 pt-3 pb-3">
        <div
          style={{ fontSize: "0.95rem", color: "#334155" }}
          className="mb-3 d-flex align-items-center "
        >
          <span className="fw-bold me-2" style={{ color: "#0f172a" }}>
            {post.user.username}
          </span>
          {isEditing ? (
            <div className="d-flex gap-2">
              <input
                className="border p-1"
                value={editedContent}
                onChange={(e) => setEditedContent(e.target.value)}
                type="text"
              />
              <div className="d-flex gap-2">
                <Button disabled={isEditPending} onClick={editMutate}>
                  {isEditPending ? <ClipLoader size={20} /> : "Save"}
                </Button>
                <Button
                  variant="danger"
                  onClick={() => {
                    setIsEditing(false);
                    setEditedContent(post.body);
                  }}
                >
                  cancel
                </Button>
              </div>
            </div>
          ) : (
            post.body
          )}
        </div>

        <PostActionsBar post={post} />

        <PostTopComment post={post} />

        <AddCommentInput post_id={post._id} queryKey={queryKey} />
      </div>
    </div>
  );
}
