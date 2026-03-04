import React, { useState, useRef } from "react";
import { Modal } from "react-bootstrap";
import { FiPlusSquare, FiImage, FiX } from "react-icons/fi";
import Button from "./Button";
import api from "../services/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast, Slide } from "react-toastify";

export default function CreatPost() {
  const [show, setShow] = useState(false);
  const [content, setContent] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);
  const notifySuccess = () =>
    toast.success("Post Created Successfully", {
      position: "bottom-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored",
      transition: Slide,
    });

  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleClose = () => {
    setShow(false);
    setContent("");
    removeImage();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleCreatPost = () => {
    const postObj = new FormData();

    if (content) {
      postObj.append("body", content);
    }

    if (fileInputRef.current?.files[0]) {
      postObj.append("image", fileInputRef.current.files[0]);
    }

    return api.post("https://route-posts.routemisr.com/posts", postObj, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
  };

  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: handleCreatPost,
    onSuccess: () => {
      handleClose();
      queryClient.invalidateQueries({ queryKey: ["GetPosts"], exact: true });
      notifySuccess()
    },
  });

  const userName = localStorage.getItem("UserName");

  return (
    <>
      {/* Trigger */}
      <Button onClick={() => setShow(true)}>
        <FiPlusSquare size={15} />
        <span className="fw-bold">Create Post</span>
      </Button>

      <Modal
        show={show}
        onHide={handleClose}
        centered
        contentClassName="border-0 shadow-lg bg-transparent"
      >
        <div className="overflow-hidden" style={{ borderRadius: "15px" }}>
          {/* TOP SECTION */}
          <div
            style={{
              backgroundColor: "rgba(15, 23, 42, 0.98)",
              backdropFilter: "blur(10px)",
              color: "white",
              padding: "10px 16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            <Button variant="danger" className="fw-bold" onClick={handleClose}>
              Cancel
            </Button>

            <span
              className="fw-bold small text-uppercase"
              style={{ letterSpacing: "1px" }}
            >
              New Post
            </span>

            <Button
              className="fw-bold"
              disabled={(!content && !imagePreview) || isPending}
              onClick={mutate}
            >
              Share
            </Button>
          </div>

          {/* BOTTOM SECTION */}
          <div className="bg-white p-3" style={{ minHeight: "200px" }}>
            {/* User Info */}
            <div className="d-flex align-items-center gap-2 mb-3 pb-3 border-bottom">
              <div
                style={{ width: "32px", height: "32px" }}
                className="bg-secondary rounded-circle"
              ></div>
              <span className="fw-bold small text-dark">{userName}</span>
            </div>

            {/* Textarea */}
            <textarea
              rows={imagePreview ? 2 : 5}
              placeholder="What's on your mind?"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="form-control border-0 shadow-none p-0 mb-3"
              style={{
                resize: "none",
                fontSize: "16px",
                color: "#262626",
              }}
            />

            {/* Image Preview */}
            {imagePreview && (
              <div className="position-relative mb-3 rounded-3 overflow-hidden border">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-100"
                  style={{ maxHeight: "300px", objectFit: "cover" }}
                />
                <button
                  type="button"
                  onClick={removeImage}
                  className="position-absolute top-0 end-0 m-2 btn btn-dark btn-sm rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: "28px", height: "28px", opacity: "0.8" }}
                >
                  <FiX size={16} />
                </button>
              </div>
            )}

            {/* Action Bar */}
            <div className="d-flex align-items-center justify-content-between border-top pt-2">
              <div className="d-flex gap-3">
                <label htmlFor="imageInput" className="m-0">
                  <FiImage size={22} style={{ cursor: "pointer" }} />
                </label>

                <input
                  id="imageInput"
                  type="file"
                  hidden
                  ref={fileInputRef}
                  onChange={handleImageChange}
                />
              </div>

              <span
                className={`small ${
                  content.length > 10 ? "text-danger" : "text-muted"
                }`}
              >
                {content.length}/100
              </span>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
