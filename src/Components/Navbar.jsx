import React, { useState, useEffect } from "react";

const Navbar = ({ cartCount = 0 }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  useEffect(() => {
    document.body.style.background = dark ? "#111827" : "#f9fafb";
    document.body.style.color = dark ? "#f9fafb" : "#111827";
  }, [dark]);

  const styles = {
    header: {
      position: "sticky",
      top: 0,
      zIndex: 50,
      background: dark ? "#1f2937" : "#90D5FF",
      padding: "12px 16px",
      borderBottom: "1px solid #e5e7eb",
      boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
    },
    navRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      maxWidth: 1200,
      margin: "0 auto",
    },
    brand: {
      fontSize: 20,
      fontWeight: "bold",
      cursor: "pointer",
      color: dark ? "#f9fafb" : "#111827",
    },
    links: {
      display: "flex",
      gap: 16,
    },
    link: {
      textDecoration: "none",
      fontSize: 15,
      color: dark ? "#e5e7eb" : "#374151",
      padding: "6px 10px",
      borderRadius: 6,
    },
    linkHover: {
      background: dark ? "#374151" : "#f3f4f6",
    },
    actions: {
      display: "flex",
      alignItems: "center",
      gap: 12,
    },
    cart: {
      position: "relative",
      fontSize: 20,
      cursor: "pointer",
      color: dark ? "#f9fafb" : "#111827",
    },
    badge: {
      position: "absolute",
      top: -8,
      right: -10,
      background: "#ef4444",
      color: "#fff",
      borderRadius: "50%",
      padding: "2px 6px",
      fontSize: 12,
      fontWeight: "bold",
    },
    hamburger: {
      fontSize: 22,
      cursor: "pointer",
      background: "none",
      border: "none",
      color: dark ? "#f9fafb" : "#111827",
    },
    mobileMenu: {
      marginTop: 10,
      display: "flex",
      flexDirection: "column",
      gap: 10,
    },
  };

  const NavLinks = () => (
    <>
      <a href="/" style={styles.link}>Home</a>
      <a href="/about" style={styles.link}>About</a>
      <a href="/contact" style={styles.link}>Contact</a>
      <a href="/setting" style={styles.link}>Setting</a>
    </>
  );

  return (
    <header style={styles.header}>
      <div style={styles.navRow}>
 
        <div style={styles.brand}> Swiftcart🛒 </div>


        {!isMobile && (
          <nav style={styles.links}>
            <NavLinks />
          </nav>
        )}

     
        <div style={styles.actions}>
          <button
            style={styles.hamburger}
            onClick={() => setDark(!dark)}
          >
            {dark ? "🌙" : "☀️"}
          </button>
          <div style={styles.cart}>
            
            {cartCount > 0 && <span style={styles.badge}>{cartCount}</span>}
          </div>
          {isMobile && (
            <button
              style={styles.hamburger}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? "✖" : "☰"}
            </button>
          )}
        </div>
      </div>

      {isMobile && menuOpen && (
        <div style={styles.mobileMenu}>
          <NavLinks />
        </div>
      )}
    </header>
  );
};

export default Navbar;
