
import React, { createContext, useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Setting from "./pages/Setting";
import "./pages/Style.css";
import DashBoard from "./Components/DashBoard";
import Viewcarts from "./pages/Viewcarts";
import AdminDashboard from "./pages/AdminDashboard";
import Footer from "./Components/Footer";

export const myContext = createContext();

const App = () => {
  const [user, setUser] = useState([]);
  const [products, setProducts] = useState([]);
  const [addcart, setAddcart] = useState([]);
  const [checkdet, setCheckdet] = useState([]);

  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

 
  useEffect(() => {
    document.body.style.backgroundColor = darkMode ? "#121212" : "#f5f5f5";
    document.body.style.color = darkMode ? "#f5f5f5" : "#121212";
    document.body.style.transition = "all 0.4s ease"; 
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div id="main-container">
      <myContext.Provider
        value={{
          user,
          setUser,
          addcart,
          setAddcart,
          checkdet,
          setCheckdet,
          products,
          setProducts,
          darkMode,
          setDarkMode, 
        }}
      >
        <Router>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/Signup" element={<Signup />} />
            <Route path="/Home" element={<Home />} />
            <Route path="/About" element={<About />} />
            <Route path="/Contact" element={<Contact />} />
            <Route path="/Setting" element={<Setting />} />
            <Route path="/DashBoard" element={<DashBoard />} />
            <Route path="/Viewcarts" element={<Viewcarts />} />
            <Route path="/AdminDashboard" element={<AdminDashboard />} />
            <Route path="/Footer" element={<Footer/>}/>
          </Routes>
        </Router>
      </myContext.Provider>
    </div>
  );
};

export default App;
