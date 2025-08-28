import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { IoMdArrowRoundBack } from "react-icons/io";

export default function Category() {
  const [item, setItem] = useState(null);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate(); // Qo'shish kerak

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`http://localhost:3500/shop/${id}`);
        setItem(res.data);
      } catch (err) {
        setItem(null);
      }
    };
    fetchData();
  }, [id]);

  const handleStatusChange = async (newStatus) => {
    try {
      await axios.patch(`http://localhost:3500/shop/${id}`, {
        status: newStatus,
      });
      setItem((prev) => ({ ...prev, status: newStatus }));
      if (newStatus === "active") {
        toast.success("Eloningiz active qilindi!", { autoClose: 1500 });
        setTimeout(() => {
          window.location.href = "http://localhost:5173/";
        }, 1700);
      } else if (newStatus === "noactive") {
        setTimeout(() => {
          window.location.href = "http://localhost:5173/";
        }, 1700);
        toast.info("Elon noaktiv qilindi!", { autoClose: 1500 });
      }
    } catch (err) {
      toast.error("Statusni o'zgartirib bo'lmadi");
    }
  };

  if (!item) {
    return <div>Yuklanmoqda...</div>;
  }

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-cyan-50 to-blue-100">
      <ToastContainer />
      {/* Back icon */}
      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-2 mb-4 text-lg font-semibold transition text-cyan-700 hover:text-cyan-900"
      >
        <IoMdArrowRoundBack size={28} />
        Orqaga
      </button>
      <div className="flex flex-col max-w-6xl gap-10 p-8 mx-auto bg-white shadow-2xl rounded-2xl lg:flex-row">
        {/* Chap: Rasm va galereya */}
        <div className="flex flex-col items-center flex-1">
          {/* Swiper asosiy galereya */}
          <Swiper
            style={{
              "--swiper-navigation-color": "#0ea5e9",
              "--swiper-pagination-color": "#0ea5e9",
              width: "100%",
              maxWidth: "400px",
              borderRadius: "1rem",
              marginBottom: "1rem",
            }}
            spaceBetween={10}
            navigation={true}
            thumbs={{ swiper: thumbsSwiper }}
            modules={[FreeMode, Navigation, Thumbs]}
            className="mySwiper2"
          >
            {item.images &&
              item.images.map((img, idx) => (
                <SwiperSlide key={idx}>
                  <img
                    src={img}
                    alt={`img-${idx}`}
                    className="object-contain w-full bg-white h-72 rounded-xl"
                  />
                </SwiperSlide>
              ))}
          </Swiper>
          {/* Swiper thumb galereya */}
          <Swiper
            onSwiper={setThumbsSwiper}
            spaceBetween={10}
            slidesPerView={Math.min(4, item.images?.length || 1)}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[FreeMode, Navigation, Thumbs]}
            className="mySwiper"
            style={{ maxWidth: "400px" }}
          >
            {item.images &&
              item.images.map((img, idx) => (
                <SwiperSlide key={idx}>
                  <img
                    src={img}
                    alt={`thumb-${idx}`}
                    className="object-contain w-full h-16 bg-gray-600 shadow-2xl rounded-2xl"
                  />
                </SwiperSlide>
              ))}
          </Swiper>
          {/* Qolgan ma'lumotlar */}
          <div className="w-full px-2 mt-6">
            <h2 className="mb-2 text-2xl font-bold text-gray-800">
              {item.name}
            </h2>
            <div className="mb-2 text-xl font-bold text-blue-700">
              {Number(item.price).toLocaleString()} UZS
            </div>

            <div className="mb-2 text-gray-600">
              <span className="font-semibold">Kategoriya:</span> {item.category}
            </div>
            <div className="mb-2 text-gray-600">
              <span className="font-semibold">Lokatsiya:</span> {item.location}
              {item.city && `, ${item.city}`}
            </div>
            <div className="mb-2 text-gray-700">
              <span className="font-semibold">Tavsif:</span>{" "}
              <span className="italic">{item.desc}</span>
            </div>
          </div>
        </div>
        {/* O'ng: Info va status */}
        <div className="flex flex-col w-full max-w-sm gap-6">
          {/* Status tugmalari */}
          <div className="flex flex-col items-center p-6 shadow bg-gray-50 rounded-xl">
            <div className="mb-3 text-lg font-semibold text-gray-700">
              E'lon statusini o'zgartirish
            </div>
            <div className="flex gap-3 mb-2">
              {(item.status == "noactive" || item.status == "pending") && (
                <button
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    item.status === "active"
                      ? "bg-green-600 text-white shadow"
                      : "bg-green-100 text-green-700 hover:bg-green-200"
                  }`}
                  onClick={() => handleStatusChange("active")}
                >
                  Aktiv
                </button>
              )}
              {(item.status == "active" || item.status == "pending") && (
                <button
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    item.status === "noactive"
                      ? "bg-red-600 text-white shadow"
                      : "bg-red-100 text-red-700 hover:bg-red-200"
                  }`}
                  onClick={() => handleStatusChange("noactive")}
                >
                  Noaktiv
                </button>
              )}
            </div>
          </div>
          {/* Muallif */}
          <div className="p-6 shadow bg-gray-50 rounded-xl">
            <div className="mb-1 text-gray-600">E’lon muallifi</div>
            <div className="text-xl font-bold text-gray-800">
              {item.username || "ADMIN"}
            </div>
            <div className="text-gray-700">{item.phone}</div>
          </div>
          {/* Manzil */}
          <div className="p-6 shadow bg-gray-50 rounded-xl">
            <div className="mb-1 text-gray-600">Manzil</div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-gray-200 rounded">
                {item.location}
              </span>
              {item.city && (
                <span className="px-3 py-1 bg-gray-200 rounded">
                  {item.city}
                </span>
              )}
            </div>
          </div>
          {/* Xarita */}
          <div className="mt-2">
            <iframe
              src={`https://yandex.uz/map-widget/v1/?text=${encodeURIComponent(
                item.location
              )}`}
              width="100%"
              height="200"
              frameBorder="0"
              allowFullScreen
              title="Map"
              className="border rounded-lg"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
