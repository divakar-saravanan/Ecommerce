import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { myContext } from "../App";

const Navbar = () => {
  const { darkMode, setDarkMode } = useContext(myContext);

  const navStyle = {
    background: darkMode
      ? "linear-gradient(90deg, #1e1e1e, #333)"
      : "linear-gradient(90deg, #007bff, #0056b3)",
    padding: "15px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "white",
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.15)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontWeight: 500,
    fontSize: "16px",
    padding: "8px 14px",
    borderRadius: "6px",
    transition: "all 0.3s ease",
  };

  const buttonStyle = {
    background: "transparent",
    border: "1px solid white",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
    color: "white",
    fontSize: "14px",
  };

  return (
    <div style={navStyle}>
      <h1 style={{ margin: 0 }}>SwiftCart</h1>
      <ul style={{ listStyle: "none", display: "flex", gap: "20px", margin: 0 }}>
        {["Home", "About", "Contact", "Setting"].map((text) => (
          <li key={text}>
            <Link
              to={text === "Home" ? "/Home" : `/${text}`}
              style={linkStyle}
            >
              {text}
            </Link>
          </li>
        ))}
        <li>
          <button
            style={buttonStyle}
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "🌞 Light" : "🌙 Dark"}
          </button>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
