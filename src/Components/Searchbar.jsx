import React, { useState } from "react";

const Searchbar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const styles = {
    wrapper: {
      display: "flex",
      alignItems: "center",
      border: "1px solid #d1d5db",
      borderRadius: 8,
      padding: "6px 10px",
      maxWidth: 400,
      margin: "10px auto",
      background: "#fff",
    },
    input: {
      flex: 1,
      border: "none",
      outline: "none",
      fontSize: 15,
      background: "transparent",
      color: "#111827",
    },
    button: {
      marginLeft: 8,
      padding: "6px 12px",
      border: "none",
      borderRadius: 6,
      background: "#2563eb",
      color: "#fff",
      fontWeight: "bold",
      cursor: "pointer",
    },
  };

  const handleSearch = () => {
    if (onSearch) {
      onSearch(query);
    } else {
      alert("Searching for: " + query);
    }
  };

  return (
    <div style={styles.wrapper}>
      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={styles.input}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
      />
      <button style={styles.button} onClick={handleSearch}>
        Search
      </button>
    </div>
  );
};

export default Searchbar;
