import React, { useEffect, useState } from "react";
import List from "./List";
import Button from "../Button/Button";

export default function Div({ users, changeUser, deleteUser }) {
  const [sortedUsers, setSortedUsers] = useState([]);

  useEffect(() => {
    setSortedUsers(users);
  }, [users]);

  const sortList = () => {
    const sorted = [...sortedUsers];
    setSortedUsers(sorted.sort((a, b) => a.name.localeCompare(b.name)));
  };

  return sortedUsers.length ? (
    <div>
      <Button title="Sort the List" handleClick={sortList} />
      {sortedUsers.map((user) => (
        <List
          key={user.id}
          user={user}
          changeUser={changeUser}
          deleteUser={deleteUser}
        />
      ))}
    </div>
  ) : null;
}
