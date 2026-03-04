import CommentsSection from "./CommentsSection";

export default function DetailedContent({ post, post_id }) {
  return (
    <div
      className="px-4 py-3 flex-grow-1"
      style={{
        overflowY: "auto",
        maxHeight: post.image ? "500px" : "auto",
      }}
    >
      {post.body && (
        <div className="d-flex gap-3 mb-4">
          <div>
            <span
              className="fw-bold me-2"
              style={{ fontSize: "0.9rem", color: "#0f172a" }}
            >
              {post.user?.username}
            </span>
            <span style={{ fontSize: "0.9rem", color: "#334155" }}>
              {post.body}
            </span>
          </div>
        </div>
      )}

      <hr style={{ borderColor: "#f1f5f9" }} />

      <CommentsSection post={post} post_id={post_id} />
    </div>
  );
}
