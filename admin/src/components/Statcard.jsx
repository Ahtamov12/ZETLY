import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Statcard() {
  const [data, setData] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    noactive: 0, // <-- changed
    pending: 0,
  });
  const [filter, setFilter] = useState("total");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get("http://localhost:3500/shop");
        const data = res.data || [];
        setData(data);
        setStats({
          total: data.length,
          active: data.filter((item) => item.status === "active").length,
          noactive: data.filter((item) => item.status === "noactive").length, // <-- changed
          pending: data.filter((item) => item.status === "pending").length,
        });
      } catch (err) {
        setData([]);
        setStats({
          total: 0,
          active: 0,
          noactive: 0, // <-- changed
          pending: 0,
        });
      }
    };
    fetchStats();
  }, []);

  // Faqat kerakli statuslar uchun filter
  let filteredData = [];
  if (filter === "total") {
    filteredData = data.filter(
      (item) =>
        item.status === "active" ||
        item.status === "pending" ||
        item.status === "noactive" // <-- changed
    );
  } else {
    filteredData = data.filter((item) => item.status === filter);
  }

  return (
    <div className="w-full max-w-full p-6 mx-auto bg-white rounded-lg">
      <h2 className="mb-6 text-2xl font-bold text-center text-gray-800">
        Mahsulotlar
      </h2>

      <div className="grid grid-cols-4 gap-4 mb-6">
        {/* Jami elonlar */}
        <div
          className={`p-4 rounded-lg cursor-pointer bg-green-50 ${
            filter === "total" ? "ring-2 ring-green-400" : ""
          }`}
          onClick={() => setFilter("total")}
        >
          <p className="text-sm text-gray-600">Jami elonlar</p>
          <p className="text-3xl font-bold text-green-600">
            {stats.active + stats.pending + stats.noactive}
          </p>
        </div>

        {/* Aktiv elonlar */}
        <div
          className={`p-4 rounded-lg cursor-pointer bg-yellow-50 ${
            filter === "active" ? "ring-2 ring-yellow-400" : ""
          }`}
          onClick={() => setFilter("active")}
        >
          <p className="text-sm text-gray-600">Aktiv elonlar</p>
          <p className="text-3xl font-bold text-yellow-600">{stats.active}</p>
        </div>

        {/* Bekor qilingan elonlar */}
        <div
          className={`p-4 rounded-lg cursor-pointer bg-red-50 ${
            filter === "noactive" ? "ring-2 ring-red-400" : ""
          }`}
          onClick={() => setFilter("noactive")}
        >
          <p className="text-sm text-gray-600">Bekor qilingan elonlar</p>
          <p className="text-3xl font-bold text-red-600">{stats.noactive}</p>
        </div>

        {/* Kutilayotgan elonlar */}
        <div
          className={`p-4 rounded-lg cursor-pointer bg-gray-50 ${
            filter === "pending" ? "ring-2 ring-gray-400" : ""
          }`}
          onClick={() => setFilter("pending")}
        >
          <p className="text-sm text-gray-600">Kutilayotgan elonlar</p>
          <p className="text-3xl font-bold text-gray-600">{stats.pending}</p>
        </div>
      </div>

      <div className="w-full mx-auto mt-8 border-t-2 border-gray-300"></div>

      {/* Filterlangan mahsulotlar ro'yxati */}
      {filteredData.length === 0 ? (
        <div className="py-8 text-center text-gray-500">
          Hech narsa topilmadi
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 mt-6 md:grid-cols-2">
          {filteredData.map((item) => (
            <Link
              to={`category/${item.id}`}
              key={item.id}
              className="relative flex p-6 pb-10 overflow-hidden bg-white shadow-md rounded-xl"
            >
              <div className="relative flex flex-col items-center flex-shrink-0 w-48">
                <img
                  src={item.images && item.images[0]}
                  alt={item.name}
                  className="object-contain w-48 rounded-lg h-36"
                />
                <div className="absolute -translate-x-1/2 left-1/2 -bottom-4">
                  <span className="px-4 py-1 text-xs font-bold text-white bg-orange-400 rounded-full shadow">
                    {item.category || ""}
                  </span>
                </div>
              </div>
              <div className="flex flex-col justify-between flex-1 pl-6">
                <div>
                  <h2 className="mb-1 text-xl font-bold">{item.name}</h2>
                  <p
                    className="mb-2 text-sm text-gray-500"
                    style={{
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      maxWidth: "220px", // enini kichikroq qilish uchun qo'shildi
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="text-gray-500">{item.location}</div>
                  <div className="ml-4 text-xl font-bold text-blue-700 whitespace-nowrap">
                    {Number(item.price).toLocaleString()} UZS
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
