import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FiX } from "react-icons/fi";
import { CiSearch, CiCircleRemove } from "react-icons/ci";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Search({ setShowSearch, showSearch }) {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState("");
  const [data, setData] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getData = async () => {
      try {
        setIsLoading(true);
        const res = await axios.get("http://localhost:3500/shop");
        setData(res.data);
      } catch (e) {
        console.error("Error fetching products:", e);
        setError("Failed to load products");
      } finally {
        setIsLoading(false);
      }
    };

    if (showSearch) {
      getData();
    }
  }, [showSearch]);

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredProducts([]);
      return;
    }

    const filtered = data.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProducts(filtered);
  }, [searchTerm, data]);

  const handleClearSearch = () => {
    setSearchTerm("");
    setFilteredProducts([]);
  };

  const handleResultClick = () => {
    setShowSearch(false);
    setSearchTerm("");
    setFilteredProducts([]);
  };

  return (
    <div className="relative flex items-center gap-2">
      {showSearch && (
        <div className="relative">
          <motion.input
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "1000px", opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            type="text"
            className="px-4 py-2 text-white bg-gray-400 border-none shadow-md rounded-2xl focus:outline-none dark:bg-gray-500 dark:text-gray-100"
            placeholder={t("menu5")}
            style={{ fontFamily: "'IBM Plex Mono',cursive" }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute text-gray-200 transform -translate-y-1/2 right-3 top-1/2 hover:text-white"
              onClick={handleClearSearch}
            >
              <CiCircleRemove className="text-xl" />
            </motion.button>
          )}
        </div>
      )}

      {showSearch ? (
        <FiX
          className="text-2xl font-bold text-black cursor-pointer dark:text-white"
          onClick={() => {
            setShowSearch(false);
            setSearchTerm("");
            setFilteredProducts([]);
          }}
        />
      ) : (
        <CiSearch
          className="text-2xl font-bold text-black cursor-pointer dark:text-white"
          onClick={() => setShowSearch(true)}
        />
      )}

      {/* Search results dropdown */}
      <AnimatePresence>
        {showSearch && searchTerm && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 z-50 w-full max-w-xl mt-2 overflow-hidden bg-white rounded-lg shadow-lg top-full dark:bg-gray-700"
          >
            {isLoading ? (
              <div className="p-4 text-center text-gray-500 dark:text-gray-300">
                Loading...
              </div>
            ) : error ? (
              <div className="p-4 text-center text-red-500">{error}</div>
            ) : filteredProducts.length === 0 ? (
              <div className="p-4 text-center text-gray-500 dark:text-gray-300">
                No products found
              </div>
            ) : (
              <>
        
                {filteredProducts && (
                  <div className="overflow-y-auto max-h-60">
                    {filteredProducts.map((product) => (
                      <Link
                        to={`/detail/${product.id}`}
                        key={product.id}
                        onClick={handleResultClick}
                      >
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.2 }}
                          className="flex items-center gap-3 p-3 border-b border-gray-200 cursor-pointer dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600"
                        >
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="object-contain w-10 h-10"
                          />
                          <div>
                            <p className="font-medium text-gray-800 dark:text-white">
                              {product.name}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-300">
                              ${product.price}
                            </p>
                          </div>
                        </motion.div>
                      </Link>
                    ))}
                  </div>
                )}
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}