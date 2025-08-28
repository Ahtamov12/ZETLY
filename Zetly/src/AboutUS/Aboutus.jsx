import { t } from "i18next";
import React from "react";
import { useTranslation } from "react-i18next";

export default function Aboutus() {
  const { t, i18n } = useTranslation();
  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    setSelectedLang(lang);
    console.log(lang);
  };
  return (
    <>
      <div className="px-4 py-8 mx-auto max-w-7xl">
        <img src="imgs/about1.jpg" alt="" className="rounded-4xl" />
        <div className="flex items-center justify-center gap-2 mb-8">
          <h1 className="text-[60px] font-bold mt-[80px] dark:text-gray-400">
            {t(`aboutus`)}
          </h1>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 mx-auto mt-20 ">
        <div className="bg-[#f5f6f7] rounded-4xl shadow-2xl flex flex-col justify-center items-center  h-90">
          <div className="absolute bottom-[-350px]">
            <img
              src="https://file.birbir.uz/web/frontend/ph1.png"
              alt=""
              className="w-[200px] h-[250px]"
            />
          </div>
          <div className="flex flex-col justify-center items-center text-start mt-[150px] ">
            <span className="text-xl font-bold text-gray-600 ">
              {t("aboutus1")}
            </span>
            <p className="text-start text-[18px] py-4 px-8">{t("aboutus2")}</p>
          </div>
        </div>
        <div className="bg-[#f5f6f7] rounded-4xl shadow-2xl p-4 flex flex-col justify-center items-center h-90">
          <div className="absolute bottom-[-350px] block">
            <img
              src="https://file.birbir.uz/web/frontend/ph2.png"
              alt=""
              className="w-[200px] h-[250px]"
            />
          </div>
          <div className="flex flex-col justify-center items-center text-start mt-[150px]">
            <span className="text-xl font-bold text-gray-600 ">
              {t("aboutus3")}
            </span>
            <p className="text-start text-[18px] py-4 px-8">{t("aboutus4")}</p>
          </div>
        </div>
        <div className="bg-[#f5f6f7] rounded-4xl shadow-2xl p-4 flex flex-col justify-center items-center">
          <div className="absolute bottom-[-350px]">
            <img
              src="https://file.birbir.uz/web/frontend/ph3.png"
              alt=""
              className="w-[200px] h-[250px]"
            />
          </div>
          <div className="flex flex-col justify-center items-center text-start mt-[160px]">
            <span className="text-xl font-bold text-gray-600 ">
              {t("aboutus5")}
            </span>
            <p className="text-start text-[18px] py-4 px-8">{t("aboutus6")}</p>
          </div>
        </div>
      </div>
      <div className="flex justify-between">
        <div className="max-w-7xl mx-auto px-4 py-8 flex justify-between mt-[50px]  gap-10">
          <div className="flex flex-col items-start justify-center">
            <h1 className="font-bold text-gray-600 text-[50px] dark:text-white">
              {t("aboutus7")}
            </h1>
            <p className="text-[18px] mt-4 w-[450px] dark:text-gray-400">
              {t("aboutus8")}
            </p>
          </div>
          <img
            src="imgs/about.jpg"
            alt=""
            className="rounded-3xl w-[500px] h-[400px]"
          />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 px-4 py-8 mx-auto mt-20 max-w-7xl">
        <div className="bg-[#f5f6f7] rounded-4xl shadow-2xl flex flex-col justify-center items-center  h-90">
          <div className="relative top-[-30px] left-[-100px]">
            <img
              src="https://file.birbir.uz/web/frontend/adv1.png"
              alt=""
              className="w-[120px] h-[120px] "
            />
          </div>
          <div className="text-start ">
            <h1 className="font-bold text-xl text-gray-600 text-start ml-[32px]">
              {t("aboutus9")}
            </h1>
            <p className="text-start text-[18px] py-2 px-8">{t("aboutus10")}</p>
          </div>
        </div>
        <div className="bg-[#f5f6f7] rounded-4xl shadow-2xl flex flex-col justify-center items-center  h-90">
          <div className="relative top-[-30px] left-[-100px]">
            <img
              src="https://file.birbir.uz/web/frontend/adv2.png"
              alt=""
              className="w-[120px] h-[120px]"
            />
          </div>
          <div className="text-start ">
            <h1 className="font-bold text-xl text-gray-600 text-start ml-[32px]">
              {t("aboutus11")}
            </h1>
            <p className="text-start text-[18px] py-2 px-8">{t("aboutus12")}</p>
          </div>
        </div>
        <div className="bg-[#f5f6f7] rounded-4xl shadow-2xl flex flex-col justify-center items-center  h-90">
          <div className="relative top-[-30px] left-[-100px]">
            <img
              src="https://file.birbir.uz/web/frontend/adv3.png"
              alt=""
              className="w-[120px] h-[120px]"
            />
          </div>
          <div className="text-start ">
            <h1 className="font-bold text-xl text-gray-600 ml-[32px]">
              {t("aboutus13")}
            </h1>
            <p className="text-start text-[18px] py-2 px-8">{t("aboutus14")}</p>
          </div>
        </div>
        <div className="bg-[#f5f6f7] rounded-4xl shadow-2xl flex flex-col justify-center items-center  h-90">
          <div className="relative top-[-30px] left-[-100px]">
            <img
              src="https://file.birbir.uz/web/frontend/adv4.png"
              alt=""
              className="w-[120px] h-[120px]"
            />
          </div>
          <div className="text-start">
            <h1 className="font-bold text-xl text-gray-600 ml-[32px]">
              {t("aboutus15")}
            </h1>
            <p className="text-start text-[18px] py-2 px-8">{t("aboutus16")}</p>
          </div>
        </div>
        <div className="bg-[#f5f6f7] rounded-4xl shadow-2xl flex flex-col justify-center items-center  h-90">
          <div className="relative top-[-30px] left-[-100px]">
            <img
              src="https://file.birbir.uz/web/frontend/adv5.png"
              alt=""
              className="w-[120px] h-[120px]"
            />
          </div>
          <div className="text-start">
            <h1 className="font-bold text-xl text-gray-600 ml-[32px]">
              {t("aboutus17")}
            </h1>
            <p className="text-start text-[18px] py-2 px-8">{t("aboutus18")}</p>
          </div>
        </div>
        <div className="bg-[#f5f6f7] rounded-4xl shadow-2xl flex flex-col justify-center items-center  h-90">
          <div className="relative top-[-30px] left-[-100px]">
            <img
              src="https://file.birbir.uz/web/frontend/adv6.png"
              alt=""
              className="w-[120px] h-[120px]"
            />
          </div>
          <div className="text-start">
            <h1 className="font-bold text-xl text-gray-600 ml-[32px]">
              {t("aboutus19")}
            </h1>
            <p className="text-start text-[18px] py-2 px-8">{t("aboutus20")}</p>
          </div>
        </div>
      </div>
    </>
  );
}
