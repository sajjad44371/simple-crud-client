import React, { use, useState } from "react";
import { Link } from "react-router";

const Users = ({ userPromise }) => {
  const users = use(userPromise);
  const [userList, setUserList] = useState(users);
  console.log(users);

  const handleAddUser = (event) => {
    event.preventDefault();
    const name = event.target.name.value;
    const email = event.target.email.value;
    const newUser = { name, email };
    console.log(name, email);

    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("After saving data", data);
        if (data.insertedId) {
          newUser._id = data.insertedId;
          const updatedUsers = [...userList, newUser];
          setUserList(updatedUsers);
          alert("User added successfully");
          event.target.reset();
        }
      });
  };

  const handleDelete = (id) => {
    console.log("Delete user", id);
    fetch(`http://localhost:3000/users/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("After delete", data);
        if (data.deletedCount > 0) {
          const remainingUsers = userList.filter((user) => user._id !== id);
          setUserList(remainingUsers);
          alert("User deleted successfully");
        }
      });
  };

  return (
    <>
      <div>
        <h2>Users {userList.length}</h2>
        <form onSubmit={handleAddUser}>
          <input type="email" name="email" id="" placeholder="Email" />
          <br />
          <input type="text" name="name" id="" placeholder="Name" />
          <br />
          <button type="submit">Submit</button>
        </form>
        <p>------------------------------------------</p>
        <div>
          {userList.map((user) => (
            <p key={user._id}>
              {user.name} : {user.email}
              <Link to={`/users/${user._id}`}> Details </Link>
              <Link to={`/update/${user._id}`}> Update </Link>
              <button onClick={() => handleDelete(user._id)}>X</button>
            </p>
          ))}
        </div>
      </div>
    </>
  );
};

export default Users;
