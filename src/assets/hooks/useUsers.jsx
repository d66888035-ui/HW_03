import React, { useEffect, useState } from "react";

import service from "../services/user";

export default function useUsers() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const response = await service.get();
      setUsers(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  const changeUser = async (user) => {
    const name = prompt("Enter a new name", user.name);
    const email = prompt("Enter a new email", user.email);
    try {
      await service.put(user.id, { name, email });
      fetchUsers();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteUser = async (user) => {
    try {
      await service.delete(user.id);
      fetchUsers();
    } catch (err) {
      console.log(err);
    }
  };

  const addUser = async (data) => {
    try {
      await service.post(data);
      fetchUsers();
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return { users, addUser, changeUser, deleteUser };
}
