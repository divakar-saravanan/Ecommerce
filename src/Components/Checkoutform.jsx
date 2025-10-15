import React, { useState } from "react";
import Tickanimation from './Ticketanimation'
import { useNavigate } from "react-router-dom";

const Checkoutform = () => {
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ textAlign: "center", padding: "20px" }}>
        <Tickanimation />
        <h2>Thank you for your purchase!</h2>
        <p>Your order has been placed successfully.</p>
        <div style={{ marginTop: "20px", display: "flex", justifyContent: "center", gap: "20px" }}>
          <button
            onClick={() => setSubmitted(false)}
            style={buttonStyle}
          >
            Back to Cart
          </button>
          <button
            onClick={() => navigate("/")}
            style={buttonStyleAlt}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        maxWidth: "400px",
        margin: "0 auto",
      }}
    >
      <input type="text" placeholder="Full Name" required style={inputStyle} />
      <input type="email" placeholder="Email" required style={inputStyle} />
      <input type="text" placeholder="Shipping Address" required style={inputStyle} />
      <input type="text" placeholder="City" required style={inputStyle} />
      <input type="number" placeholder="Pincode" required style={inputStyle} />
      <button type="submit" style={submitStyle}>Place Order</button>
    </form>
  );
};

const inputStyle = {
  padding: "10px",
  fontSize: "16px",
  borderRadius: "5px",
  border: "1px solid #ccc",
};

const submitStyle = {
  backgroundColor: "#28a745",
  color: "white",
  border: "none",
  padding: "12px",
  borderRadius: "8px",
  fontSize: "16px",
  cursor: "pointer",
};

const buttonStyle = {
  backgroundColor: "#007bff",
  color: "white",
  border: "none",
  padding: "10px 20px",
  borderRadius: "6px",
  cursor: "pointer",
};

const buttonStyleAlt = {
  ...buttonStyle,
  backgroundColor: "#6c757d",
};

export default Checkoutform;
