import React, { useState, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Aboutus from "./AboutUS/Aboutus";
import Favorite from "./favorit/Favorite";
import Put from "./to put/Put";
import Rules from "./platform rules/Rules";
import Detail from "./Details/Detail";
import Content from "./components/Content"; // yuqoriga import qiling
export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved === "dark";
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  return (
    <div className="flex flex-col w-full min-h-screen transition-colors duration-300 bg-white dark:bg-gray-900">
      <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <div className="grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/aboutus" element={<Aboutus />} />
          <Route path="/favorite" element={<Favorite />} />
          <Route path="/put" element={<Put />} />
          <Route path="/Rules" element={<Rules />} />
          <Route path="/detail/:id" element={<Detail />} />
          <Route path="/zetly" element={<Content />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
