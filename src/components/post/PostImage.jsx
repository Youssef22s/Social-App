export default function PostImage({ image }) {
  if (!image) return null;

  return (
    <img
      src={image}
      alt="Post"
      className="w-100"
      style={{
        objectFit: "cover",
        maxHeight: "600px",
        borderTop: "1px solid rgba(0,0,0,0.03)",
        borderBottom: "1px solid rgba(0,0,0,0.03)",
      }}
    />
  );
}
