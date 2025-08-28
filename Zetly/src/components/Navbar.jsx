import React, { useState, useEffect } from "react";
import { CiHeart, CiSearch, CiCircleRemove } from "react-icons/ci";
import { GoPlus } from "react-icons/go";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { LuSun } from "react-icons/lu";
import { FaMoon } from "react-icons/fa";
import { HiChevronDown } from "react-icons/hi";
import { useTranslation } from "react-i18next";
import { FiX } from "react-icons/fi";
import Search from "./Search";

export default function Navbar({ isDarkMode, setIsDarkMode }) {
  const [showSearch, setShowSearch] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState("UZ");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setIsDarkMode(true);
    } else {
      document.documentElement.classList.remove("dark");
      setIsDarkMode(false);
    }
  }, [setIsDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }
      return next;
    });
  };

  const { t, i18n } = useTranslation();
  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    setSelectedLang(lang);
    console.log(lang);
  };

  const languages = [
    { code: "EN", label: "ENG", img: "/imgs/eng.png" },
    { code: "RU", label: "Рус", img: "/imgs/rus.png" },
    { code: "UZ", label: "UZ", img: "/imgs/uzb.png" },
  ];

  return (
    <>
      <div className="flex items-center justify-between w-full px-4 py-2 mx-auto transition-colors duration-300 bg-white dark:bg-gray-900">
        <div className="flex items-center gap-2">
          <img src="imgs/Navbar.png" alt="Zetly" className="max-w-[100px]" />
          <Link
            to={"/"}
            className="text-4xl font-bold text-gray-900 cursor-pointer dark:text-white"
            style={{ fontFamily: "Lobster', cursive" }}
          >
            Zetly
          </Link>
        </div>
        <div className="flex items-center justify-center gap-5">
          {!showSearch && (
            <>
              <Link
                to="/aboutus"
                className="text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white text-[18px] hover:underline"
                style={{ fontFamily: "'IBM Plex Mono',cursive" }}
              >
                {t("about")}
              </Link>
              <Link
                className="text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white text-[18px] hover:underline"
                style={{ fontFamily: "'IBM Plex Mono',cursive" }}
                onClick={() =>
                  window.open("https://t.me/Akhtamov_11", "_blank")
                }
              >
                {t("menu2")}
              </Link>
              <Link
                to="/favorite"
                style={{ fontFamily: "'IBM Plex Mono',cursive" }}
                className="text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white text-[18px] hover:underline"
              >
                <div className="flex items-center gap-2">
                  <CiHeart /> {t("menu3")}
                </div>
              </Link>
              <div className="relative inline-block">
                <button
                  style={{ fontFamily: "'IBM Plex Mono',cursive" }}
                  className="flex items-center gap-1 px-2 py-1 rounded-md focus:outline-none"
                  onClick={() => setIsOpen(!isOpen)}
                >
                  <img
                    src={languages.find((l) => l.code === selectedLang).img}
                    alt={selectedLang}
                    className="w-8 h-6"
                  />
                  <span
                    className={
                      selectedLang ===
                      languages.find((l) => l.code === selectedLang).code
                        ? "font-bold text-gray-900 dark:text-white"
                        : "text-gray-700 dark:text-gray-200"
                    }
                  >
                    {languages.find((l) => l.code === selectedLang).label}
                  </span>
                  <span
                    className="transition-transform transform dark:text-white"
                    style={{
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  >
                    <HiChevronDown />
                  </span>
                </button>

                {isOpen && (
                  <div className="absolute z-50 w-40 p-2 mt-2 bg-white rounded-md shadow-md dark:bg-gray-800">
                    {languages.map((lang) => (
                      <div
                        key={lang.code}
                        className={`flex items-center gap-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded ${
                          selectedLang === lang.code
                            ? "font-bold text-gray-900 dark:text-white"
                            : "text-gray-700 dark:text-gray-200"
                        }`}
                        onClick={() => {
                          changeLanguage(lang.code);
                          setIsOpen(false);
                        }}
                      >
                        <img
                          src={lang.img}
                          alt={lang.code}
                          className="w-8 h-6 "
                        />
                        <span>{lang.label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-4">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={isDarkMode ? "moon" : "sun"}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3 }}
                    className="cursor-pointer"
                    onClick={toggleTheme}
                  >
                    {isDarkMode ? (
                      <FaMoon className="text-[24px] text-gray-200" />
                    ) : (
                      <LuSun className="text-[24px] text-yellow-500" />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
              <button className="flex items-center justify-center gap-2 px-5 py-3 text-white transition duration-300 ease-in-out rounded-full bg-cyan-950 hover:bg-cyan-800">
                <Link
                  to="/put"
                  className="flex items-center gap-2 text-white"
                  style={{ fontFamily: "'IBM Plex Mono',cursive" }}
                >
                  {t("menu4")}
                  <GoPlus className="text-xl text-black bg-white rounded-full" />
                </Link>
              </button>
            </>
          )}
          <Search showSearch={showSearch} setShowSearch={setShowSearch} />
        </div>
      </div>
    </>
  );
}
