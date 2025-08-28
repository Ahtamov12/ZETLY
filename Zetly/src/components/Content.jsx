import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next"; // Tarjima uchun import

export default function Content() {
  const { t } = useTranslation(); // Tarjima funksiyasi
  const [likedIds, setLikedIds] = useState([]);
  const [data, setData] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("likedIds")) || [];
    setLikedIds(stored);
  }, []);

  const toggleLike = (id) => {
    let updated;
    if (likedIds.includes(id)) {
      updated = likedIds.filter((itemId) => itemId !== id);
    } else {
      updated = [...likedIds, id];
    }
    setLikedIds(updated);
    localStorage.setItem("likedIds", JSON.stringify(updated));
  };

  const getData = async () => {
    try {
      const res = await axios.get("http://localhost:3500/shop");
      setData(res.data);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-wrap justify-center -m-4">
          {data
            .filter((item) => item.status === "active") // faqat active elonlar
            .map((item) => {
              const isLiked = likedIds.includes(item.id);
              return (
                <div key={item.id} className="w-full p-4 lg:w-1/4 md:w-1/2">
                  <div className="flex flex-col overflow-hidden transition-transform duration-300 bg-white shadow-lg dark:bg-gray-800 rounded-2xl hover:-translate-y-2 hover:shadow-2xl">
                    <div className="relative flex items-center justify-center p-4 bg-gray-100 h-60 dark:bg-gray-900 rounded-xl">
                      <img
                        alt={item.name}
                        className="object-contain w-full h-full rounded-xl"
                        src={
                          item.images && item.images.length > 0
                            ? item.images[0]
                            : "https://dummyimage.com/420x260"
                        }
                      />
                      <div className="absolute top-3 right-3">
                        {isLiked ? (
                          <FaHeart
                            className="text-[26px] text-red-500 cursor-pointer drop-shadow"
                            onClick={() => toggleLike(item.id)}
                          />
                        ) : (
                          <FaRegHeart
                            className="text-[26px] text-gray-400 cursor-pointer drop-shadow"
                            onClick={() => toggleLike(item.id)}
                          />
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col flex-1 p-5">
                      <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                        {item.name}
                      </h2>
                      <div className="flex items-center justify-between gap-8 mb-1 ">
                        <span className="text-[12px] text-gray-500 dark:text-gray-400 text-nowrap">
                          {t("content")}{" "}
                          <span className="font-medium">{item.category}</span>
                        </span>
                        <span className="text-[12px] text-gray-500 dark:text-gray-400 text-nowrap">
                          {t("content1")}{" "}
                          <span className="font-medium">{item.location}</span>
                        </span>
                      </div>
                      <p className="mb-4 text-lg font-bold text-cyan-900 dark:text-cyan-300">
                        {item.price}UZS
                      </p>
                      <p className="mb-4 text-sm text-gray-700 dark:text-gray-300 line-clamp-2">
                        {item.desc
                          .split("\n")
                          .slice(0, 1)
                          .join(" ")
                          .substring(0, 100)}
                      </p>
                      <div className="mt-auto">
                        <Link
                          to={`/detail/${item.id}`}
                          className="inline-block w-full px-4 py-2 font-semibold text-center text-white transition rounded-lg bg-cyan-900 hover:bg-cyan-700"
                        >
                          {t("content2")}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </>
  );
}
