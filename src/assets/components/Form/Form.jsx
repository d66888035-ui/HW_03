import React from "react";

export default function Form({ data, handleSubmit, changeInput }) {
  return (
    <form className="form" action="submit" onSubmit={handleSubmit}>
      <label htmlFor="name">Name: </label>
      <input
        type="text"
        defaultValue={data.name}
        name="name"
        // ref={nameRef}
        onChange={changeInput}
      />
      <label htmlFor="username">Username: </label>
      <input
        type="text"
        name="username"
        defaultValue={data.username}
        // ref={usernameRef}
        onChange={changeInput}
      />
      <label htmlFor="email">Email: </label>
      <input
        type="text"
        name="email"
        defaultValue={data.email}
        // ref={emailRef}
        onChange={changeInput}
      />
      <button>Add User</button>
    </form>
  );
}
