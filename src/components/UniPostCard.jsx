import HomePostCard from "./HomePostCard";
import DetailedPostCard from "./DetailedPostCard";

export default function UniPostCard({
  post,
  variant = "home",
  post_id,
  queryKey,
}) {
  const isDetailed = variant === "detailed";

  if (isDetailed) {
    return (
      <DetailedPostCard
        post={post}
        post_id={post_id}
        queryKey={queryKey}
      />
    );
  }

  return <HomePostCard post={post} queryKey={queryKey} />;
}