import React from "react";
import { useLoaderData } from "react-router";

const UpdateUser = () => {
  const user = useLoaderData();

  const handleUpdateUser = (event) => {
    event.preventDefault();
    const name = event.target.name.value;
    const email = event.target.email.value;
    const updatedUser = { name, email };
    console.log("Updating user", updatedUser);

    fetch(`http://localhost:3000/users/${user._id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(updatedUser),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("After updating user", data);
        if (data.modifiedCount > 0) {
          alert("User updated successfully");
        }
      });
  };

  return (
    <>
      <div>
        <h2>Update User Profile</h2>
        <form onSubmit={handleUpdateUser}>
          <input type="email" name="email" id="" defaultValue={user.email} />
          <br />
          <input type="text" name="name" id="" defaultValue={user.name} />
          <br />
          <input type="submit" value="Update User" />
        </form>
      </div>
    </>
  );
};

export default UpdateUser;
