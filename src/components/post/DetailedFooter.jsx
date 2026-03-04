import AddCommentInput from "../AddCommentInput";

export default function DetailedFooter({ post, post_id, queryKey }) {
  return (
    <div className="border-top" style={{ borderColor: "#f1f5f9" }}>
      <div className="px-4 pt-3 pb-2 d-flex justify-content-between align-items-center">
        <div className="d-flex gap-3 text-dark">
          <i className="bi bi-heart fs-4"></i>
          <i className="bi bi-chat fs-4"></i>
          <i className="bi bi-send fs-4"></i>
        </div>
        <i
          className={`bi ${
            post.bookmarked ? "bi-bookmark-fill text-warning" : "bi-bookmark"
          } fs-4`}
        ></i>
      </div>

      <div
        className="px-4 pb-2 fw-bold"
        style={{
          fontSize: "0.9rem",
          color: "#0f172a",
        }}
      >
        {post.likesCount || 0} likes
      </div>

      <AddCommentInput post_id={post_id} queryKey={queryKey} />
    </div>
  );
}
