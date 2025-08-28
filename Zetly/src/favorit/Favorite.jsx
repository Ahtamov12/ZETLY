import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { useTranslation } from "react-i18next";

export default function Favorite() {
  const { t } = useTranslation();
  const [likedIds, setLikedIds] = useState([]);
  const [data, setData] = useState([]);

  // LocalStorage dan o'qish
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("likedIds")) || [];
    setLikedIds(stored);
  }, []);

  // Barcha mahsulotlarni olish
  useEffect(() => {
    axios
      .get("http://localhost:3500/shop")
      .then((res) => setData(res.data))
      .catch((e) => console.log(e));
  }, []);

  // Faqat liked mahsulotlar
  const favorites = data.filter((item) => likedIds.includes(item.id));

  return (
    <div className="flex flex-col items-center justify-center mx-auto text-black max-w-7xl">
      {favorites.length === 0 ? (
        <>
          <img
            src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxODAiIGhlaWdodD0iMTgwIiBmaWxsPSJub25lIj48cGF0aCBmaWxsPSIjRjVGNkY3IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik01OCAxOGE4IDggMCAwIDEgOCA4djhoNDh2LThhOC4wMDEgOC4wMDEgMCAwIDEgMTMuNjU3LTUuNjU3QTguMDAxIDguMDAxIDAgMCAxIDEzMCAyNnY4aDE2YTE2LjAwMiAxNi4wMDIgMCAwIDEgMTYgMTZ2OTZjMCA0LjI0My0xLjY4NiA4LjMxMy00LjY4NiAxMS4zMTRBMTYuMDA0IDE2LjAwNCAwIDAgMSAxNDYgMTYySDM0YTE2LjAwMiAxNi4wMDIgMCAwIDEtMTYtMTZWNTBhMTYgMTYgMCAwIDEgMTYtMTZoMTZ2LThhOCA4IDAgMCAxIDgtOFptMzEuNTI4IDU3LjEyOGMtMTMuMTA0LTEzLjI1Ni0zMS45Mi0uOTkyLTMxLjUyIDE3LjA4LjI0IDEwLjg4IDguNzYgMjEuMzEyIDI1LjU2IDMxLjI4OGwuNDI0LjI1NmMxLjk3NiAxLjE3NiA0LjUyIDIuNjg4IDYuMDA4IDIuNjg4IDEuNDg4IDAgNC4wMzItMS41MTIgNi0yLjY4OGwuNDMyLS4yNTZjMTYuOC05Ljk3NiAyNS4zMi0yMC40MDggMjUuNTYtMzEuMjg4LjQtMTguMDgtMTguNDE2LTMwLjMzNi0zMS41Mi0xNy4wOGEuNjY0LjY2NCAwIDAgMS0uOTM2IDAiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjwvc3ZnPg=="
            alt=""
          />
          <h1 className="mt-4 text-2xl font-bold text-black dark:text-white">
            {t("favorit")}
          </h1>
          <p className="text-gray-500 text-[18px] max-w-xs break-words leading-relaxed text-center dark:text-gray-300 ">
            {t("favorit1")}
          </p>
        </>
      ) : (
        <div className="flex flex-wrap justify-center w-full mt-8 -m-4">
          {favorites.map((item) => (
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
                    <FaHeart
                      className="text-[26px] text-red-500 drop-shadow cursor-pointer"
                      onClick={() => {
                        const updated = likedIds.filter((id) => id !== item.id);
                        setLikedIds(updated);
                        localStorage.setItem("likedIds", JSON.stringify(updated));
                      }}
                    />
                  </div>
                </div>
                <div className="flex flex-col flex-1 p-5">
                  <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                    {item.name}
                  </h2>
                  <div className="flex gap-4 mb-1">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Kategoriya:{" "}
                      <span className="font-medium">{item.category}</span>
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Lokatsiya:{" "}
                      <span className="font-medium">{item.location}</span>
                    </span>
                  </div>
                  <p className="mb-4 text-lg font-bold text-cyan-900 dark:text-cyan-300">
                    ${item.price}
                  </p>
                  <p className="mb-4 text-sm text-gray-700 dark:text-gray-300">
                    {(() => {
                      const firstLine = item.desc?.split("\n")[0] || "";
                      return firstLine.length > 60
                        ? firstLine.slice(0, 60) + "..."
                        : firstLine + (item.desc?.split("\n").length > 1 ? "..." : "");
                    })()}
                  </p>
                  <div className="mt-auto">
                    <Link
                      to="/detail"
                      className="inline-block w-full px-4 py-2 font-semibold text-center text-white transition rounded-lg bg-cyan-900 hover:bg-cyan-700"
                    >
                      Batafsil ko‘rish
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
