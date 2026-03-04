import React from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { SyncLoader } from "react-spinners";

import api from "../services/api";
import Button from "../components/Button";
// import DetailedPostCard from "../components/DetailedPostCard";
import UniPostCard from "../components/UniPostCard";
import { Helmet } from "react-helmet";

export default function PostDetails() {
  const { _id } = useParams();

  function getSinglePosts() {
    return api.get(`/posts/${_id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  }

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["GetSinglePosts", _id],
    queryFn: getSinglePosts,
    enabled: !!_id,
  });

  if (isLoading) {
    return (
      <div className="center">
        <SyncLoader size={20} color="RGB(51, 57, 74)" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="center">
        <h3 className="py-5 fw-bold" style={{ color: "#33394a" }}>
          POST NOT FOUND
        </h3>
      </div>
    );
  }

  const postData = data.data.data.post;

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>Post Page</title>
      </Helmet>
      <div className="min-vh-100 py-4">
        <div className="mx-auto py-5" style={{ maxWidth: "900px" }}>
          <div className="mb-3 pt-5">
            <Link to="/home" style={{ textDecoration: "none" }}>
              <Button variant="secondary">
                <i className="bi bi-arrow-left"></i>Back to Home
              </Button>
            </Link>
          </div>

          <UniPostCard
            post={postData}
            variant="detailed"
            post_id={_id}
            queryKey={["GetPostComments", _id]}
          />
        </div>
      </div>
    </>
  );
}
