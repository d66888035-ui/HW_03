import React from "react";
import useUsers from "../../hooks/useUsers";
import FormUsers from "./FormUsers";
import Div from "./Div";

export default function Users() {
  const { users, addUser, changeUser, deleteUser } = useUsers();

  return (
    <>
      <FormUsers addUser={addUser} />
      <Div users={users} changeUser={changeUser} deleteUser={deleteUser} />
    </>
  );
}
