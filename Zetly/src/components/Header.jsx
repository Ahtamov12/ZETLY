import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
export default function Header() {
  return (
    <div className="px-2 mx-auto max-w-7xl sm:px-6 lg:px-8 ">
      <Swiper className="shadow-2xl mySwiper rounded-2xl">
        <SwiperSlide>
          <img
            className="rounded-2xl max-h-[411.66px]"
            src="imgs/banner.jpg"
            alt=""
          />
        </SwiperSlide>
        <SwiperSlide>
          <img className="rounded-2xl " src="imgs/Header.jpg" alt="" />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
