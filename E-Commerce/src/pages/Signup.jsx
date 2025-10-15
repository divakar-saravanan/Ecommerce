import React, { useContext, useRef, useState } from "react";
import { myContext } from "../App";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const val = useContext(myContext);
  const navi = useNavigate();

  const [error, setError] = useState(""); // ✅ state to hold error msg

  const usref = useRef();
  const fnameref = useRef();
  const lnameref = useRef();
  const mailref = useRef();
  const mobileref = useRef();
  const passref = useRef();
  const cpassref = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (passref.current.value !== cpassref.current.value) {
      setError("❌ Passwords do not match");
      return; // stop navigation & saving
    }

    // clear error if correct
    setError("");

    val.setUser((cur) => [
      ...cur,
      {
        fname: fnameref.current.value,
        lname: lnameref.current.value,
        usname: usref.current.value,
        mail: mailref.current.value,
        mobile: mobileref.current.value,
        password: passref.current.value,
      },
    ]);

    navi("/");
  };

  // ✅ Inline CSS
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
    gap: "8px",
  };

  const inputStyle = {
    padding: "6px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
  };

  const labelStyle = {
    fontWeight: "bold",
    fontSize: "13px",
    color: "#333",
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
    transition: "background 0.3s",
  };

  const errorStyle = {
    color: "red",
    fontSize: "12px",
    textAlign: "center",
    marginBottom: "5px",
  };

  return (
    <div style={containerStyle}>
      <form style={formStyle} onSubmit={handleSubmit}>
        <h2 style={{ textAlign: "center", marginBottom: "10px", color: "#007bff" }}>Sign Up</h2>

        {error && <p style={errorStyle}>{error}</p>}

        <label style={labelStyle}>First Name</label>
        <input type="text" ref={fnameref} style={inputStyle} required />

        <label style={labelStyle}>Last Name</label>
        <input type="text" ref={lnameref} style={inputStyle} required />

        <label style={labelStyle}>Username</label>
        <input type="text" ref={usref} style={inputStyle} required />

        <label style={labelStyle}>Email</label>
        <input type="email" ref={mailref} style={inputStyle} required />

        <label style={labelStyle}>Mobile</label>
        <input type="tel" ref={mobileref} style={inputStyle} required />

        <label style={labelStyle}>Password</label>
        <input type="password" ref={passref} style={inputStyle} required />

        <label style={labelStyle}>Confirm Password</label>
        <input type="password" ref={cpassref} style={inputStyle} required />

        <button type="submit" style={buttonStyle}>Sign Up</button>
      </form>
    </div>
  );
};

export default Signup;
