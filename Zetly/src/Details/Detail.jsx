import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/thumbs";
import { FreeMode, Thumbs } from "swiper/modules";
import { FaTelegramPlane } from "react-icons/fa";
import { BsFillTelephoneOutboundFill } from "react-icons/bs";
import { useTranslation } from "react-i18next"; // <-- Tarjima uchun import

export default function Detail() {
  const { t } = useTranslation(); // <-- Tarjima funksiyasi
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

  useEffect(() => {
    axios
      .get(`http://localhost:3500/shop/${id}`)
      .then((res) => setData(res.data));
  }, [id]);

  // Theme effect
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <section className="min-h-screen bg-gray-100 dark:bg-[#151f2e] py-10 px-2 relative transition-colors duration-300">
      {data && (
        <div className="max-w-6xl max-h-1000 mx-auto bg-white dark:bg-[#1b263b] rounded-2xl shadow-2xl p-4 md:p-6 flex flex-col md:flex-row gap-6 transition-colors duration-300">
          {/* Chap: Swiper va thumb */}
          <div className="flex flex-col items-center md:w-1/2">
            <div className="flex items-center justify-center w-full p-2 shadow-lg rounded-2xl bg-gray-100 dark:bg-[#222f43] transition-colors duration-300">
              <Swiper
                spaceBetween={10}
                thumbs={{ swiper: thumbsSwiper }}
                modules={[FreeMode, Thumbs]}
                className="mySwiper2"
              >
                {(data.images && data.images.length > 0
                  ? data.images
                  : ["https://dummyimage.com/420x260"]
                ).map((img, idx) => (
                  <SwiperSlide key={idx}>
                    <img
                      src={img}
                      alt={data.name}
                      className="object-contain rounded-xl"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            <Swiper
              onSwiper={setThumbsSwiper}
              spaceBetween={10}
              slidesPerView={Math.min(
                (data.images && data.images.length) || 1,
                4
              )}
              freeMode={true}
              watchSlidesProgress={true}
              modules={[FreeMode, Thumbs]}
              className="mt-4 mySwiper"
            >
              {(data.images && data.images.length > 0
                ? data.images
                : ["https://dummyimage.com/420x260"]
              ).map((img, idx) => (
                <SwiperSlide key={idx}>
                  <img
                    src={img}
                    alt={data.name}
                    className="object-contain !w-20 !h-20 rounded-lg shadow border-2 border-transparent group-hover:border-blue-500 transition-all duration-200 bg-white dark:bg-gray-800"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          {/* O'ng: Info */}
          <div className="flex flex-col justify-center flex-1 text-gray-900 transition-colors duration-300 dark:text-white">
            <h1 className="mb-2 text-2xl font-bold md:text-3xl">{data.name}</h1>
            <div className="mb-4 text-xl font-bold text-cyan-700 dark:text-cyan-400">
              {Number(data.price).toLocaleString()} UZS
            </div>
            <div className="mb-3">
              <span className="inline-block px-3 py-1 mb-2 text-xs font-semibold rounded-full bg-cyan-200 dark:bg-cyan-700 text-cyan-900 dark:text-white">
                {data.category}
              </span>
            </div>
            <div className="mb-4">
              <span className="block mb-1 font-bold">{t("detail")}</span>
              <p className="text-gray-700 dark:text-gray-200">{data.desc}</p>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="bg-gray-100 dark:bg-[#222f43] rounded-xl p-4 transition-colors duration-300">
                <div className="mb-1 text-xs font-semibold text-gray-500 dark:text-gray-400">
                  {t("detail1")}
                </div>
                <div className="font-medium">{data.location}</div>
              </div>
              <div className="bg-gray-100 dark:bg-[#222f43] rounded-xl p-4 transition-colors duration-300">
                <div className="mb-1 text-xs font-semibold text-gray-500 dark:text-gray-400">
                  {t("detail2")}
                </div>
                <div className="font-medium">+{data.phone}</div>
              </div>
              <div className="bg-gray-100 dark:bg-[#222f43] rounded-xl p-4 transition-colors duration-300">
                <div className="mb-1 text-xs font-semibold text-gray-500 dark:text-gray-400">
                  {t("detail3")}
                </div>
                <div className="font-medium">{data.username}</div>
              </div>
              <div className="bg-gray-100 dark:bg-[#222f43] rounded-xl p-4 transition-colors duration-300">
                <div className="mb-1 text-xs font-semibold text-gray-500 dark:text-gray-400">
                  {t("detail4")}
                </div>
                <div className="font-medium break-all">{data.useremail}</div>
                {/* ICONLAR EMAIL PASTIDA */}
              </div>
              <div className="flex items-center justify-center mt-4 gap-15">
                <a
                  href={`tel:${data.phone}`}
                  className="bg-[#222f43] dark:bg-gray-200 p-3 rounded-full shadow-lg hover:scale-105 transition flex items-center justify-center h-12 w-12"
                  title="Telefon qilish"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <BsFillTelephoneOutboundFill className="text-2xl text-cyan-400 dark:text-cyan-700" />
                </a>
                <a
                  href={`https://t.me/+${data.phone}`} // kerakli telegram linkini qo'ying
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#222f43] dark:bg-gray-200 p-3 rounded-full shadow-lg hover:scale-105 transition flex items-center justify-center h-12 w-12"
                  title="Telegramga o'tish"
                >
                  <FaTelegramPlane className="text-2xl text-cyan-400 dark:text-cyan-700" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
