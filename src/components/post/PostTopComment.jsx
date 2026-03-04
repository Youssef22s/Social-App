import { Link } from "react-router-dom";

export default function PostTopComment({ post }) {
  if (!post.commentsCount || !post.topComment) return null;

  return (
    <div className="my-1">
      <div
        style={{ fontSize: "0.9rem", color: "#334155" }}
        className="mb-2 d-flex justify-content-between"
      >
        <div className="d-flex">
          <img
            src={post.topComment.commentCreator.photo}
            alt={post.topComment.commentCreator.name}
            className="rounded-circle shadow-sm me-1"
            style={{
              width: "38px",
              height: "38px",
              objectFit: "cover",
              border: "2px solid #f8fafc",
            }}
          />
          <div>
            <div>
              <span className="fw-bold me-1">
                {post.topComment.commentCreator.username}
              </span>
              <span>{post.topComment.content}</span>
            </div>

            <div className="text-muted" style={{ fontSize: 10 }}>
              {new Date(post.topComment.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>
      </div>

      {post.commentsCount > 1 && (
        <div
          className="text-muted ms-1 mb-2"
          style={{ fontSize: "0.9rem", cursor: "pointer" }}
        >
          <Link
            to={`/PostDetails/${post._id}`}
            style={{ textDecoration: "none" }}
          >
            View all {post.commentsCount} comments
          </Link>
        </div>
      )}
    </div>
  );
}
