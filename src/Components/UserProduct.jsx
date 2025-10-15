import React, { useContext, useEffect, useState } from "react";
import { myContext } from "../App";

const UserProduct = () => {
  const cartval = useContext(myContext);
  const [products, setProducts] = useState([]);
  const [btn, setBtn] = useState(false);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  function addingCart(val) {
    products.forEach((cur) => {
      if (cur.id === val) {
        cartval.setAddcart((c) => [
          ...c,
          {
            id: cur.id,
            title: cur.title,
            price: cur.price,
            image: cur.image,
            category: cur.category,
          },
        ]);
        cur.active = true;
      }
    });
    setBtn(!btn);
  }

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        padding: "30px",
        gap: "25px",
        backgroundColor: "#f5f5f5",
        minHeight: "100vh",
      }}
    >
      {products.map((cur, i) => {
        return (
          <div
            key={i}
            style={{
              backgroundColor: "lightblue",
              border: "1px solid #ddd",
              borderRadius: "12px",
              width: "240px",
              padding: "15px",
              textAlign: "center",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              transition: "transform 0.2s ease-in-out",
            }}
          >
            <img
              src={cur.image}
              alt={cur.title}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "contain",
                marginBottom: "10px",
                borderRadius: "8px",
              }}
            />
            <h3 style={{ fontSize: "16px", margin: "10px 0" }}>{cur.title}</h3>
            <h5 style={{ margin: "5px 0", color: "#333" }}>₹ {cur.price}</h5>
            <h5 style={{ margin: "5px 0", color: "#888" }}>{cur.category}</h5>
            <button
              value={cur.active}
              onClick={() => addingCart(cur.id)}
              style={{
                marginTop: "12px",
                padding: "10px 15px",
                backgroundColor: cur.active ? "#28a745" : "#007bff",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "bold",
                transition: "background-color 0.3s",
              }}
            >
              {cur.active ? "Added" : "Add to Cart"}
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default UserProduct;
