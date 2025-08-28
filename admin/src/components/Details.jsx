import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function Details() {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    if (id) {
      axios
        .get(`http://localhost:3500/shop/${id}`)
        .then((res) => setItem(res.data));
    }
  }, [id]);

  if (id && !item) {
    return (
      <div className="flex items-center justify-center h-64">
        <span>Yuklanmoqda...</span>
      </div>
    );
  }

  if (id && item) {
    return (
      <div className="flex flex-col min-h-screen gap-10 p-8 md:flex-row bg-gradient-to-br from-cyan-50 to-blue-100">
        {/* Chapda rasm va galereya */}
        <div className="flex flex-col items-center flex-1">
          <img
            src={item.images && item.images[0]}
            alt={item.name}
            className="object-contain w-full max-w-xl mb-4 bg-white shadow-lg rounded-2xl"
            style={{ maxHeight: 400 }}
          />
          <div className="flex flex-wrap justify-center gap-3">
            {item.images &&
              item.images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`img-${idx}`}
                  className="object-cover w-20 h-20 transition shadow rounded-xl hover:scale-105"
                />
              ))}
          </div>
        </div>
        {/* O'ngda info */}
        <div className="flex flex-col flex-1 gap-6">
          <div className="p-6 bg-white shadow-lg rounded-2xl">
            <div className="flex flex-col justify-between flex-1">
              <div>
                <h2 className="mb-1 text-xl font-bold">{item.name}</h2>
                <p className="mb-2 text-sm text-gray-500">
                  {item.desc?.length > 60
                    ? item.desc.slice(0, 60) + "..."
                    : item.desc}
                </p>
                <div className="mb-2 text-gray-500">
                  {item.location}
                  {item.city && `, ${item.city}`}
                </div>
              </div>
              <div className="text-xl font-bold text-blue-700">
                {Number(item.price).toLocaleString()} UZS
              </div>
            </div>
          </div>
          <div className="p-6 bg-white shadow-lg rounded-2xl">
            <div className="mb-2 font-semibold text-gray-700">
              E’lon muallifi
            </div>
            <div className="text-xl font-bold text-gray-800">
              {item.username || "ADMIN"}
            </div>
            <div className="mt-2 text-gray-700">{item.phone}</div>
          </div>
          <div className="p-6 bg-white shadow-lg rounded-2xl">
            <div className="mb-2 font-semibold text-gray-700">Manzil</div>
            <div className="text-gray-700">{item.location}</div>
            {item.city && <div className="text-gray-700">{item.city}</div>}
          </div>
        </div>
      </div>
    );
  }

  return <div>Statcard va umumiy ro'yxat</div>;
}
