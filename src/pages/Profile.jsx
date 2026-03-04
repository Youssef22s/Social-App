import React from "react";
import { useQuery } from "@tanstack/react-query";
import SyncLoader from "react-spinners/SyncLoader";
import api from "../services/api";

import ProfileCard from "../components/ProfileCard";
import { Helmet } from "react-helmet";

export default function Profile() {
  function getUserProfile() {
    return api.get("/users/profile-data", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
  }

  const { data, isError, isLoading, error } = useQuery({
    queryKey: ["GetUserProfile"],
    queryFn: getUserProfile,
    refetchOnMount: false,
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
        <h3>{error.message}</h3>
      </div>
    );
  }

  const userData = data.data.data.user;
  localStorage.setItem("UserName", userData.username);

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{userData.name} Profile</title>
      </Helmet>
      <div
        className="min-vh-100 pt-5 pb-5 px-3"
        style={{ backgroundColor: "#f4f4f5" }}
      >
        <div
          className="mx-auto pt-5"
          style={{ width: "100%", maxWidth: "700px" }}
        >
          <ProfileCard userData={userData} />
        </div>
      </div>
    </>
  );
}
