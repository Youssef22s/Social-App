export default function DetailedImage({ image }) {
  if (!image) return null;

  return (
    <div
      className="col-12 col-md-7 bg-light d-flex align-items-center justify-content-center"
      style={{ borderRight: "1px solid rgba(0,0,0,0.05)" }}
    >
      <img
        src={image}
        alt="Post content"
        className="img-fluid w-100"
        style={{ maxHeight: "750px", objectFit: "cover" }}
      />
    </div>
  );
}
