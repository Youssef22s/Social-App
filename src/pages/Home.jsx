import { SyncLoader } from "react-spinners";
import { useQuery } from "@tanstack/react-query";
import api from "../services/api";
// import PostCard from "../components/PostCard";
import "../index.css";
import CreatPost from "../components/CreatPost";
import UniPostCard from "../components/UniPostCard";
// import { Fragment, useEffect, useState } from "react";
// import Button from "../components/Button";
import { Helmet } from "react-helmet";

export default function Home() {
  // const [posts, setPosts] = useState([]);
  // const [isloading, setisloading] = useState(false);
  // const [isError, setisError] = useState(false);

  // function getAllPosts() {
  //   setisloading(true);
  //   api
  //     .get("/posts", {
  //       headers: {
  //         Authorization: `Bearer ${localStorage.getItem("token")}`,
  //       },
  //     })
  //     .then((res) => {
  //       setPosts(res.data.data.posts);
  //       console.log(res.data.data.posts);
  //     })
  //     .catch((err) => {
  //       setisError(err.response.data.message);
  //     })
  //     .finally(() => {
  //       setisloading(false);
  //     });
  // }

  // useEffect(() => {
  //   getAllPosts();
  // }, []);

  function getAllPosts() {
    return api.get("/posts", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
  }

  const { data, isError, isLoading, error, refetch } = useQuery({
    queryKey: ["GetPosts"],
    queryFn: getAllPosts,
    refetchInterval: 50000,
    // refetchOnMount: false,
    // gcTime: 3000,
    // enabled: false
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
        <h3>Error: {error.message || "Something went wrong"}</h3>
      </div>
    );
  }

  const posts = data.data.data.posts;

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>Home Page</title>
      </Helmet>
      <div
        className="d-flex justify-content-cente"
        style={{ backgroundColor: "#fafafa", minHeight: "100vh" }}
      >
        <div
          className="mx-auto"
          style={{ width: "100%", maxWidth: "600px", marginTop: "80px" }}
        >
          {/* <div className="py-5 me-auto">
          <Button onClick={refetch}>Refresh</Button>
          </div> */}

          <div className="py-4">
            <CreatPost />
          </div>

          {posts.map((post) => (
            <UniPostCard
              key={post._id}
              post={post}
              variant="home"
              queryKey={["GetPosts"]}
            />
          ))}
        </div>
      </div>
    </>
  );
}
