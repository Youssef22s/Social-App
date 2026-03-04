import React from "react";
import Button from "../components/Button";

export default function ProfileCard({ userData }) {
  return (
    <div
      className="card border-0 bg-white mb-4"
      style={{
        borderRadius: "12px",
        boxShadow:
          "0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.01)",
        overflow: "hidden",
      }}
    >
      {userData.cover ? (
        <img
          src={userData.cover}
          alt="Cover"
          style={{
            width: "100%",
            height: "140px",
            objectFit: "cover",
          }}
        />
      ) : (
        <div
          style={{
            height: "140px",
            background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
          }}
        ></div>
      )}

      <div className="px-4 px-sm-5 pb-4 position-relative">
        <div className="d-flex justify-content-between align-items-end">
          <img
            src={userData.photo || "https://via.placeholder.com/150"}
            alt={userData.name}
            className="rounded-circle bg-white"
            style={{
              width: "110px",
              height: "110px",
              marginTop: "-55px",
              objectFit: "cover",
              border: "4px solid #fff",
            }}
          />

          <Button variant="secondary">Edit Profile</Button>
        </div>

        <div className="mt-3 mb-3">
          <h3 className="fw-bold mb-0">{userData.name || "No Name"}</h3>

          <p className="text-muted mb-0">@{userData.username || "username"}</p>

          <div className="pt-3">
            <p className="text-muted mb-0">
              Email: {userData.email || "email"}
            </p>

            <p className="text-muted mb-0">
              Birthday:{" "}
              {userData.dateOfBirth
                ? new Date(userData.dateOfBirth).toLocaleDateString()
                : "Birthday"}
            </p>

            <p className="text-muted mb-0">
              Created At:{" "}
              {userData.createdAt
                ? new Date(userData.createdAt).toLocaleDateString()
                : "Created At"}
            </p>
          </div>
        </div>

        <p className="text-muted">Welcome to my profile 🚀</p>

        <div className="d-flex gap-4 mt-4 pt-3 border-top">
          <div>
            <strong>{userData.postsCount || 0}</strong> Posts
          </div>

          <div>
            <strong>{userData.followersCount || 0}</strong> Followers
          </div>

          <div>
            <strong>{userData.followingCount || 0}</strong> Following
          </div>
        </div>
      </div>
    </div>
  );
}
