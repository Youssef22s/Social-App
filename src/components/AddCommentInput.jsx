import React, { useState } from "react";
import Button from "./Button";
import api from "../services/api";
import { ClipLoader } from "react-spinners";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function AddCommentInput({ post_id, queryKey }) {
  const [CommentValue, setCommentValue] = useState("");

  function handleAddComment() {
    const commentObj = {
      content: CommentValue,
    };

    return api.post(`/posts/${post_id}/comments`, commentObj, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
  }

  const queryClientObj = useQueryClient();

  const { mutate: addCommentMutation, isPending } = useMutation({
    mutationFn: handleAddComment,
    onSuccess: () => {
      queryClientObj.invalidateQueries({ queryKey: queryKey });
    },
    onError: () => {},
    onSettled: () => {},
  });

  return (
    <>
      <div
        className="px-4 py-3 d-flex align-items-center"
        style={{ borderTop: "1px solid rgba(0,0,0,0.05)" }}
      >
        <input
          type="text"
          onChange={(e) => setCommentValue(e.target.value)}
          className="form-control bg-light  rounded-pill px-4 py-2"
          placeholder="Add a comment..."
          style={{ fontSize: "0.9rem", boxShadow: "none" }}
        />
        <div className="px-3 py-2">
          <Button
            onClick={addCommentMutation}
            className="py-2 px-3 border"
            disabled={isPending}
          >
            {isPending ? (
              <>
                <ClipLoader size={20} />
              </>
            ) : (
              <>Post</>
            )}
          </Button>
        </div>
      </div>
    </>
  );
}
