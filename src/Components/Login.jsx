import React from "react";
import { useState, useContext } from "react";
import UserContext from "../Context/userContext";
const Login = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");

  const {setUser} = useContext(UserContext);

  function handlesubmit(e) {
    e.preventDefault();
    setUser({userName,password})
  }
  return    (
    <div className="flex item-center gap-3">
      <input
      className="border rounded"
        type="text"
        value={userName}
        onChange={(e) => {
          setUserName(e.target.value);
        }}
        placeholder="UserName"
      />
      <input
      className="border rounded"
        type="text"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value);
        }}
        placeholder="password"
      />
      <button className="border rounded" onClick={handlesubmit}> SUBMIT </button>
    </div>
  );
};

export default Login;
