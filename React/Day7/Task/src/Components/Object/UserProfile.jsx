
import React, { useState } from "react";

function UserProfile() {
  const [user, setUser] = useState({
    name: "Bala",
    age: 22,
    city: "Chennai"
  });

  const addEmail = () => {
    setUser({
      ...user,
      email: "bala@gmail.com"
    });
  };

  const updateName = () => {
    setUser({ ...user, name: "Akash" });
  };

  const updateAge = () => {
    setUser({ ...user, age: 25 });
  };

  const deleteCity = () => {
    const { city, ...updatedUser } = user;
    setUser(updatedUser);
  };

  const updateMultiple = () => {
    setUser({
      ...user,
      name: "Arun",
      age: 24,
      city: "Chennai"
    });
  };

  return (
    <div>
      <h2>User Profile</h2>

      <button onClick={addEmail}>Add Email</button>
      <button onClick={updateName}>Update Name</button>
      <button onClick={updateAge}>Update Age</button>
      <button onClick={deleteCity}>Delete City</button>
      <button onClick={updateMultiple}>Update Multiple</button>

      <pre>{JSON.stringify(user, null, 2)}</pre>
    </div>
  );
}

export default UserProfile;
