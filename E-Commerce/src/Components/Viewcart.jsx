import React, { useContext } from "react";
import { myContext } from "../App";
import { MdOutlineCancel } from "react-icons/md";

const outerContainerStyle = {
  background: "linear-gradient(135deg, #e3f2fd, #bbdefb)", // Soft gradient
  minHeight: "100vh",
  padding: "40px 20px",
  display: "flex",
  justifyContent: "center",
  alignItems: "flex-start",
};

const cardContainerStyle = {
  display: "flex",
  gap: "25px",
  flexWrap: "wrap",
  justifyContent: "center",
  width: "100%",
  maxWidth: "1200px",
};

const cardStyle = {
  background: "rgba(255, 255, 255, 0.9)",
  borderRadius: "16px",
  width: "200px",
  padding: "16px",
  textAlign: "center",
  boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)",
  backdropFilter: "blur(8px)",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
};

const imageStyle = {
  width: "120px",
  height: "120px",
  objectFit: "cover",
  borderRadius: "10px",
  marginBottom: "12px",
  boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
};

const titleStyle = {
  fontSize: "15px",
  fontWeight: "600",
  color: "#333",
  margin: "6px 0",
};

const priceStyle = {
  margin: "4px 0",
  color: "#007bff",
  fontWeight: "bold",
  fontSize: "14px",
};

const categoryStyle = {
  margin: "4px 0",
  color: "#666",
  fontSize: "13px",
};

const buttonStyle = {
  marginTop: "10px",
  padding: "8px 10px",
  backgroundColor: "#ff4d4d",
  color: "white",
  border: "none",
  borderRadius: "50%",
  cursor: "pointer",
  boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  fontSize: "18px",
  transition: "background-color 0.3s ease, transform 0.2s ease",
};

const Viewcart = () => {
  const cartval = useContext(myContext);

  const deleteCart = (val) => {
    cartval.setAddcart((cur) => {
      return cur.filter((c) => c.id !== val);
    });
  };

  return (
    <div style={outerContainerStyle}>
      <div style={cardContainerStyle}>
        {cartval.addcart.map((cur) => {
          return (
            <div
              style={{
                ...cardStyle,
              }}
              key={cur.id}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow =
                  "0 10px 25px rgba(0, 0, 0, 0.15)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow =
                  "0 8px 20px rgba(0, 0, 0, 0.1)";
              }}
            >
              <img src={cur.image} alt={cur.title} style={imageStyle} />
              <h3 style={titleStyle}>{cur.title}</h3>
              <h5 style={priceStyle}>₹{cur.price}</h5>
              <h5 style={categoryStyle}>{cur.category}</h5>
              <button
                style={buttonStyle}
                onClick={() => deleteCart(cur.id)}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = "#e60000";
                  e.currentTarget.style.transform = "scale(1.1)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = "#ff4d4d";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                <MdOutlineCancel />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Viewcart;
