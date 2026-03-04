import { useQuery } from "@tanstack/react-query";
import { SyncLoader } from "react-spinners";
import api from "../../services/api";
import CommentItem from "./CommentItem";

export default function CommentsSection({ post, post_id }) {
  function getPostComments() {
    return api.get(`/posts/${post_id}/comments`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  }

  const { data, isLoading, isError } = useQuery({
    queryKey: ["GetPostComments", post_id],
    queryFn: getPostComments,
  });

  const comments = data?.data.data.comments || [];

  return (
    <>
      <div
        className="text-muted fw-semibold mb-3"
        style={{ fontSize: "0.85rem" }}
      >
        Comments ({comments.length})
      </div>

      {isLoading && (
        <div className="text-center py-4">
          <SyncLoader size={8} />
        </div>
      )}

      {isError && (
        <div className="text-center text-danger py-3">
          Failed to load comments
        </div>
      )}

      {!isLoading &&
        !isError &&
        comments.map((comment) => (
          <CommentItem
            key={comment._id}
            comment={comment}
            post={post}
            post_id={post_id}
          />
        ))}
    </>
  );
}
