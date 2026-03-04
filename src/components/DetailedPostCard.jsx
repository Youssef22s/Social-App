import React from "react";
import DetailedLayout from "./post/DetailedLayout";

export default function DetailedPostCard({
  post,
  post_id,
  queryKey,
}) {
  return (
    <DetailedLayout
      post={post}
      post_id={post_id}
      queryKey={queryKey}
    />
  );
}