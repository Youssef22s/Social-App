import { useContext, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { MdDelete, MdEdit } from "react-icons/md";
import { toast, Slide } from "react-toastify";
import Button from "../Button";
import { AuthContext } from "../../context/AuthContext";
import api from "../../services/api";

export default function CommentItem({ comment, post, post_id }) {
  const { userID } = useContext(AuthContext);
  const queryClient = useQueryClient();

  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(comment.content);

  const isMyComment = userID === comment?.commentCreator?._id;

  /* ================= DELETE ================= */

  function handleDeleteMyComment() {
    return api.delete(
      `https://route-posts.routemisr.com/posts/${post._id}/comments/${comment._id}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
  }

  const { mutate: deleteMutate, isPending: isDeletePending } = useMutation({
    mutationFn: handleDeleteMyComment,
    onSuccess: () => {
      queryClient
        .invalidateQueries({
          queryKey: ["GetPostComments", post_id],
        })
        .then(() => {
          toast.success("Comment Deleted Successfully", {
            position: "bottom-right",
            autoClose: 3000,
            theme: "colored",
            transition: Slide,
          });
        });
    },
  });

  /* ================= EDIT ================= */

  function handleEditMyComment() {
    return api.put(
      `https://route-posts.routemisr.com/posts/${post._id}/comments/${comment._id}`,
      { content: editedContent },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
  }

  const { mutate: editMutate, isPending: isEditPending } = useMutation({
    mutationFn: handleEditMyComment,
    onSuccess: () => {
      queryClient
        .invalidateQueries({
          queryKey: ["GetPostComments", post_id],
        })
        .then(() => {
          setIsEditing(false);
          toast.success("Comment Updated Successfully", {
            position: "bottom-right",
            autoClose: 3000,
            theme: "colored",
            transition: Slide,
          });
        });
    },
  });

  return (
    <div className="mb-3 d-flex justify-content-between">
      <div className="d-flex align-items-center gap-3">
        <img
          src={comment.commentCreator?.photo}
          alt={comment.commentCreator?.name}
          className="rounded-circle"
          style={{ width: 32, height: 32, objectFit: "cover" }}
        />

        <div>
          <div>
            <span className="fw-bold me-2">{comment.commentCreator?.name}</span>

            {isEditing ? (
              <div className="d-flex gap-2 mt-2">
                <input
                  value={editedContent}
                  onChange={(e) => setEditedContent(e.target.value)}
                  className="form-control form-control-sm"
                />
                <Button size="sm" disabled={isEditPending} onClick={editMutate}>
                  Save
                </Button>
                <Button
                  size="sm"
                  variant="light"
                  className="border"
                  onClick={() => {
                    setIsEditing(false);
                    setEditedContent(comment.content);
                  }}
                >
                  Cancel
                </Button>
              </div>
            ) : (
              <span>{comment.content}</span>
            )}
          </div>

          <div className="text-muted" style={{ fontSize: "0.7rem" }}>
            {new Date(comment.createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>

      {isMyComment && !isEditing && (
        <div className="d-flex gap-2">
          <Button
            variant="light"
            className="border"
            onClick={() => setIsEditing(true)}
          >
            <MdEdit size={16} />
          </Button>

          <Button
            disabled={isDeletePending}
            onClick={deleteMutate}
            variant="light"
            className="border text-danger"
          >
            <MdDelete size={16} />
          </Button>
        </div>
      )}
    </div>
  );
}
