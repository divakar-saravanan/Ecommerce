import React, { useContext, useRef, useState } from "react";
import { myContext } from "../App";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navi = useNavigate();
  const [msg, setMsg] = useState("");

  const val = useContext(myContext);

  const usref = useRef();
  const passref = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = val.user.find((cur) => cur.usname === usref.current.value);

    if (!user) {
      setMsg("❌ Username not found");
      return;
    }

    if (user.password !== passref.current.value) {
      setMsg("❌ Incorrect password");
      return;
    }

    // ✅ Login success
    setMsg("");
    navi("/Home");
  };

  // 🔷 Same style as Signup
  const containerStyle = {
    background: "linear-gradient(to right, #a1c4fd, #c2e9fb)",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial, sans-serif",
  };

  const formStyle = {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
    width: "90%",
    maxWidth: "300px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  };

  const labelStyle = {
    fontWeight: "bold",
    fontSize: "13px",
    color: "#333",
  };

  const inputStyle = {
    padding: "6px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
  };

  const buttonStyle = {
    backgroundColor: "#007bff",
    color: "#fff",
    padding: "8px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
    marginTop: "6px",
    transition: "background-color 0.3s",
  };

  const msgStyle = {
    color: "red",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: "13px",
  };

  const linkStyle = {
    color: "#007bff",
    textAlign: "center",
    cursor: "pointer",
    marginTop: "10px",
    textDecoration: "underline",
    fontSize: "13px",
  };

  return (
    <div style={containerStyle}>
      <form style={formStyle} onSubmit={handleSubmit}>
        <h2 style={{ textAlign: "center", marginBottom: "10px", color: "#007bff" }}>
          Login
        </h2>

        <label style={labelStyle}>Username</label>
        <input type="text" ref={usref} style={inputStyle} required />

        <label style={labelStyle}>Password</label>
        <input type="password" ref={passref} style={inputStyle} required />

        <button type="submit" style={buttonStyle}>
          Login
        </button>

        {msg && <p style={msgStyle}>{msg}</p>}

        <p style={linkStyle} onClick={() => navi("/Signup")}>
          Create new user account
        </p>
      </form>
    </div>
  );
};

export default Login;
