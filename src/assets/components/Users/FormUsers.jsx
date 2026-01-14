import React, { useState /*useRef*/ } from "react";
import Form from "../Form/Form";
import "./style.sass";

export default function FormUsers({ addUser }) {
  // const nameRef = useRef();
  // const usernameRef = useRef();
  // const emailRef = useRef();

  const [data, setData] = useState({
    name: "Alex",
    username: "Alex345",
    email: "alex@gmail.com",
  });

  const changeInput = (e) => {
    setData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // const data = {
    //   name: nameRef.current.value,
    //   username: usernameRef.current.value,
    //   email: emailRef.current.value,
    // };

    addUser(data);
  };

  return (
    <Form data={data} handleSubmit={handleSubmit} changeInput={changeInput} />
  );
}
