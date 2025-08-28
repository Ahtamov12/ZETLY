import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import { FreeMode, Pagination } from "swiper/modules";
import { useTranslation } from "react-i18next"; 

export default function Category() {
  const { t, i18n } = useTranslation(); 

  return (
    <>
      <div className="flex flex-col items-center justify-center gap-4 mt-20">
        <Swiper
          slidesPerView={6}
          spaceBetween={30}
          freeMode={true}
          pagination={{
            clickable: true,
          }}
          modules={[FreeMode, Pagination]}
          className="mySwiper"
          breakpoints={{
            0: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            640: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 30,
            },
            1024: {
              slidesPerView: 6,
              spaceBetween: 40,
            },
          }}
        >
          <SwiperSlide>
            <div className="bg-white relative shadow-md rounded-lg  flex flex-col items-center justify-center h-[200px] w-[200px] ">
              <p className="text-[18px] absolute top-4 dark:text-black">
                {t("categ1")}
              </p>
              <img
                src="https://img.birbir.uz/i/200x200-fit/files/f1/41/0b1c21c61cabb19aa739061acfce.png"
                alt=""
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="bg-white shadow-md rounded-lg  flex flex-col items-center justify-center h-[200px] w-[200px]">
              <p className="text-[18px] absolute top-4 dark:text-black">
                {t("categ2")}
              </p>
              <img
                src="https://img.birbir.uz/i/200x200-fit/files/60/be/62678093e049f450431b7199787c.png"
                alt=""
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="bg-white shadow-md rounded-lg  flex flex-col items-center justify-center h-[200px] w-[200px]">
              <p className="text-[18px] absolute top-4 dark:text-black">
                {t("categ3")}
              </p>
              <img
                src="https://img.birbir.uz/i/200x200-fit/files/d2/cd/70ab498011f2b1acfda3d6ba69c4.png"
                alt=""
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="bg-white shadow-md rounded-lg  flex flex-col items-center justify-center h-[200px] w-[200px]">
              <p className="text-[18px] absolute top-4 dark:text-black">
                {t("categ4")}
              </p>
              <img
                src="https://img.birbir.uz/i/200x200-fit/files/c1/f3/1b460554604b716121b2fc3d86e1.png"
                alt=""
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="bg-white shadow-md rounded-lg  flex flex-col items-center justify-center h-[200px] w-[200px]">
              <p className="text-[18px] absolute top-4 dark:text-black">
                {t("categ5")}
              </p>
              <img
                src="https://img.birbir.uz/i/200x200-fit/files/0a/3f/11f30afd8607c7a4388f3a293629.png"
                alt=""
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="bg-white shadow-md rounded-lg  flex flex-col items-center justify-center h-[200px] w-[200px]">
              <p className="text-[18px] absolute top-4 dark:text-black">
                {t("categ6")}
              </p>
              <img
                src="https://img.birbir.uz/i/200x200-fit/files/00/7e/edd3f44cf54542486b5698b1b803.png"
                alt=""
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="bg-white shadow-md rounded-lg  flex flex-col items-center justify-center h-[200px] w-[200px]">
              <p className="text-[18px] absolute top-4 dark:text-black">
                {t("categ7")}
              </p>
              <img
                src="https://img.birbir.uz/i/200x200-fit/files/b7/d2/86bdeccbe24208a8bc69aeb70d5b.png"
                alt=""
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="bg-white shadow-md rounded-lg  flex flex-col items-center justify-center h-[200px] w-[200px]">
              <p className="text-[18px] absolute top-4 dark:text-black">
                {t("categ8")}
              </p>
              <img
                src="https://img.birbir.uz/i/200x200-fit/files/9b/9c/76055df330343c9a09c77070539c.png"
                alt=""
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="bg-white shadow-md rounded-lg  flex flex-col items-center justify-center h-[200px] w-[200px]">
              <p className="text-[18px] absolute top-4 dark:text-black">
                {t("categ9")}
              </p>
              <img
                src="https://img.birbir.uz/i/200x200-fit/files/78/a6/504b5f5136481048e85847b40c35.png"
                alt=""
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            {" "}
            <div className="bg-white shadow-md rounded-lg  flex flex-col items-center justify-center h-[200px] w-[200px]">
              <p className="text-[18px] absolute top-4 dark:text-black">
                {t("categ10")}
              </p>
              <img
                src="https://img.birbir.uz/i/200x200-fit/files/6d/11/d1164d6a390624bf8034b2f42aa2.png"
                alt=""
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="bg-white shadow-md rounded-lg  flex flex-col items-center justify-center h-[200px] w-[200px]">
              <p className="text-[18px] absolute top-4 dark:text-black">
                {t("categ11")}
              </p>
              <img
                src="https://img.birbir.uz/i/200x200-fit/files/89/87/7acb3988698f369394e350e62c87.png"
                alt=""
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            {" "}
            <div className="bg-white shadow-md rounded-lg  flex flex-col items-center justify-center h-[200px] w-[200px]">
              <p className="text-[18px] absolute top-4 dark:text-black">
                {t("categ12")}
              </p>
              <img
                src="https://img.birbir.uz/i/200x200-fit/files/cb/17/3ec1483924c85c6766a03012e2ea.png"
                alt=""
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="bg-white shadow-md rounded-lg  flex flex-col items-center justify-center h-[200px] w-[200px]">
              <p className="text-[18px] absolute top-4 dark:text-black">
                {t("categ13")}
              </p>
              <img
                src="https://img.birbir.uz/i/200x200-fit/files/8e/cf/6b83f4cd1bae8dd06154dd0cc553.png"
                alt=""
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            {" "}
            <div className="bg-white shadow-md rounded-lg  flex flex-col items-center justify-center h-[200px] w-[200px]">
              <p className="text-[18px] absolute top-4 dark:text-black">
                {t("categ14")}
              </p>
              <img
                src="https://img.birbir.uz/i/200x200-fit/files/47/b6/9522383c01e8b5f13f929c153455.png"
                alt=""
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            {" "}
            <div className="bg-white shadow-md rounded-lg  flex flex-col items-center justify-center h-[200px] w-[200px]">
              <p className="text-[18px] absolute top-4 dark:text-black">
                {t("categ15")}
              </p>
              <img
                src="https://img.birbir.uz/i/200x200-fit/files/57/ae/b481aeb49a372a252e2d382d930a.png"
                alt=""
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            {" "}
            <div className="bg-white shadow-md rounded-lg  flex flex-col items-center justify-center h-[200px] w-[200px]">
              <p className="text-[18px] absolute top-4 dark:text-black">
                {t("categ16")}
              </p>
              <img
                src="https://img.birbir.uz/i/200x200-fit/files/70/1e/d5b44bc213109eb955363747a411.png"
                alt=""
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            {" "}
            <div className="bg-white shadow-md rounded-lg  flex flex-col items-center justify-center h-[200px] w-[200px]">
              <p className="text-[18px] absolute top-4 dark:text-black">
                {t("categ17")}
              </p>
              <img
                src="https://img.birbir.uz/i/200x200-fit/files/3e/e7/12028807df2b7877a19589f67a6b.png"
                alt=""
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="bg-white shadow-md rounded-lg  flex flex-col items-center justify-center h-[200px] w-[200px]">
              <p className="text-[18px] absolute top-4 dark:text-black">
                {t("categ18")}
              </p>
              <img
                src="https://img.birbir.uz/i/200x200-fit/files/55/ed/7f8b0cc78148ddc69f7dc2dd56ab.png"
                alt=""
              />
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </>
  );
}
