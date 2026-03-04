import DetailedHeader from "./DetailedHeader";
import DetailedImage from "./DetailedImage";
import DetailedContent from "./DetailedContent";
import DetailedFooter from "./DetailedFooter";

export default function DetailedLayout({ post, post_id, queryKey }) {
  return (
    <div
      className="card border-0 bg-white"
      style={{
        borderRadius: "12px",
        boxShadow:
          "0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.01)",
        overflow: "hidden",
      }}
    >
      <div className="row g-0">
        <DetailedImage image={post.image} />

        <div
          className={`col-12 ${
            post.image ? "col-md-5" : "col-12"
          } d-flex flex-column`}
        >
          <DetailedHeader post={post} />

          <DetailedContent post={post} post_id={post_id} />

          <DetailedFooter post={post} post_id={post_id} queryKey={queryKey} />
        </div>
      </div>
    </div>
  );
}
