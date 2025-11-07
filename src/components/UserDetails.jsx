import React from "react";
import { useLoaderData } from "react-router";

const UserDetails = () => {
  const user = useLoaderData();
  return (
    <>
      <div>
        <h2>User Details Page</h2>
        <h2>Name: {user.name}</h2>
        <h2>Name: {user.email}</h2>
      </div>
    </>
  );
};

export default UserDetails;
