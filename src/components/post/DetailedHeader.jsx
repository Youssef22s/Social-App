export default function DetailedHeader({ post }) {
  return (
    <div
      className="d-flex justify-content-between align-items-center px-4 py-3 border-bottom"
      style={{ borderColor: "#f1f5f9" }}
    >
      <div className="d-flex align-items-center gap-3">
        <img
          src={post.user?.photo}
          alt={post.user?.name}
          className="rounded-circle shadow-sm"
          style={{
            width: "40px",
            height: "40px",
            objectFit: "cover",
            border: "2px solid #f8fafc",
          }}
        />
        <div>
          <div
            className="fw-bold lh-1 mb-1"
            style={{ fontSize: "0.95rem", color: "#0f172a" }}
          >
            {post.user?.username}
          </div>
          <div className="text-muted lh-1" style={{ fontSize: "0.75rem" }}>
            {new Date(post.createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>
    </div>
  );
}
