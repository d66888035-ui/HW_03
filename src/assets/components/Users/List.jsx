import React, { useState } from "react";
import Button from "../Button/Button";

export default function List({ user, changeUser, deleteUser }) {
  const [active, setActive] = useState(false);
  const fields = ["id", "name", "username", "email"];

  return (
    <ul className={active ? "active" : ""}>
      <Button title="Change User" handleClick={() => changeUser(user)} />
      <Button title="Delete User" handleClick={() => deleteUser(user)} />
      <Button title="Change Color" handleClick={() => setActive(!active)} />

      {fields.map((field) => (
        <li key={user[field]}>
          {field}: {user[field]}
        </li>
      ))}
    </ul>
  );
}
