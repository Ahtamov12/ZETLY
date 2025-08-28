import axios from "axios";
import React, { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { CgClose } from "react-icons/cg";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Put() {
  const [inputValue, setInputValue] = useState("");
  const [isError, setIsError] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isVerified, setIsVerified] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [filledFields, setFilledFields] = useState({
    images: false,
    name: false,
    category: false,
    terms: false,
    features: false,
    location: false,
    description: false,
    contactInfo: false,
    contactMethods: false,
  });
  const [imgs, setImg] = useState([]);
  const [price, setPrice] = useState("");
  const [desc, setDesc] = useState(""); // Tavsif uchun
  const [category, setCategory] = useState("");
  const [productName, setProductName] = useState(""); // Nomi uchun

  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const handlePost = async () => {
    const missingFields = [];

    if (!inputValue.trim()) missingFields.push("Mahsulot nomi");
    if (!email.trim()) missingFields.push("Email");
    if (!phoneNumber.trim()) missingFields.push("Telefon raqami");
    if (!desc.trim() || desc.trim().length < 40)
      missingFields.push("Tavsif (kamida 40 ta belgidan iborat)");
    if (!selectedRegion) missingFields.push("Hudud");
    if (!price.trim()) missingFields.push("Narx");
    if (imgs.length === 0) missingFields.push("Rasm");
    if (!name.trim()) missingFields.push("Ism");
    if (!category.trim()) missingFields.push("Kategoriya");

    if (missingFields.length > 0) {
      const errorText = `Iltimos barcha maydonlarni to'ldiring`;
      setErrorMessage(errorText);
      setMessage("");
      toast.error(errorText, { autoClose: 4000 });
      return;
    }
    {
      setMessage("Joylashtirildi");
      setErrorMessage("");
      const newId = Date.now().toString();
      const postData = {
        id: newId,
        name: inputValue,
        price: price,
        desc: desc,
        images: imgs,
        category: category,
        location: selectedRegion,
        phone: phoneNumber,
        username: name,
        useremail: email,
        status: "pending",
      };
      try {
        await axios.post("http://localhost:3500/shop", postData);
        toast.info("E'lon tasdiqlanishini kuting!", { autoClose: 2000 });
        setTimeout(() => {
          setInputValue("");
          setName("");
          setEmail("");
          setPhoneNumber("");
          setSelectedRegion("");
          setPrice("");
          setDesc("");
          setImg([]);
          setMessage("");
          navigate("/");
        }, 2200);
      } catch (error) {
        setErrorMessage("Xatolik yuz berdi!");
        setMessage("");
      }
    }
  };

  const regions = [
    "Toshkent",
    "Samarqand",
    "Buxoro",
    "Andijon",
    "Farg'ona",
    "Namangan",
    "Qashqadaryo",
    "Surxondaryo",
    "Xorazm",
    "Navoiy",
    "Jizzax",
    "Sirdaryo",
    "Qoraqalpog'iston Respublikasi",
  ];

  const filteredRegions = regions.filter((region) =>
    region.toLowerCase().includes(searchValue.toLowerCase())
  );

  const FileUpload = async (e) => {
    const formData = new FormData();
    formData.append("file", e.target.files[0]);
    try {
      const res = await axios.post(
        "https://api.uzpin.games/api/v1/globals/upload",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      setImg([...imgs, res.data.file_url]);
    } catch (error) {
      console.error(error);
    }
  };
  const formatPhoneNumber = (phoneNumber) => {
    if (!phoneNumber) return "";

    const cleaned = phoneNumber.replace(/\D/g, "");
    const match = cleaned.match(
      /^(\d{0,3})(\d{0,2})(\d{0,3})(\d{0,2})(\d{0,2})$/
    );

    if (!match) return "";

    return [
      match[1] ? `+${match[1]}` : "",
      match[2] ? ` ${match[2]}` : "",
      match[3] ? ` ${match[3]}` : "",
      match[4] ? ` ${match[4]}` : "",
      match[5] ? ` ${match[5]}` : "",
    ]
      .join("")
      .trim();
  };

  return (
    <>
      <ToastContainer />
      <div className="flex flex-col mx-auto text-black max-w-7xl">
        <div className="font-bold text-[60px] text-start mt-10 ml-10 text-gray-700">
          <h1 className="dark:text-gray-200 text-[60px]">{t("puts")}</h1>
        </div>
        <div className="flex items-center justify-between mt-10 ml-10">
          <div className="w-[850px] flex flex-col  rounded-4xl bg-white shadow-lg p-10">
            <h1 className="text-[24px] font-bold">{t("puts1")}</h1>
            <p className="text-gray-700 font-bold text-[18px]">{t("puts2")}</p>
            <div className="border-2 border-dashed border-gray-300 rounded-xl mt-5 p-10 max-w-[950px] min-h-[250px] flex flex-col items-center justify-center bg-gray-50">
              <label
                htmlFor="file-upload"
                className="flex flex-col items-center justify-center w-full cursor-pointer"
              >
                <svg
                  className="w-12 h-12 mb-3 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 48 48"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 32V40C8 41.1046 8.89543 42 10 42H38C39.1046 42 40 41.1046 40 40V32M24 34V6M24 6L16 14M24 6L32 14"
                  />
                </svg>
                <span className="mb-2 text-lg font-semibold text-gray-700">
                  {t("puts1")}
                </span>
                <span className="mb-4 text-sm text-gray-500">{t("puts2")}</span>
                <input
                  id="file-upload"
                  type="file"
                  className="hidden"
                  onChange={(e) => FileUpload(e)}
                  accept="image/png, image/jpeg"
                  multiple
                  ref={fileInputRef}
                />
                <span className="text-xs text-gray-500">{t("puts5")}</span>
              </label>
              <div className="flex flex-wrap gap-5 mt-6">
                {imgs.map((img, indx) => (
                  <div key={indx} className="relative">
                    <button
                      onClick={() => setImg(imgs.filter((_, i) => i !== indx))}
                      className="absolute flex items-center justify-center p-1 text-lg text-white bg-black rounded-full cursor-pointer top-2 right-2 bg-opacity-60"
                    >
                      <CgClose />
                    </button>
                    <img
                      src={img}
                      alt="Product"
                      className="w-[120px] h-[120px] object-cover rounded-lg border border-gray-200 shadow"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="w-[850px] flex flex-col mt-10 ml-10 rounded-4xl bg-white shadow-lg p-10">
          <h1 className="text-[28px] font-bold text-gray-700">{t("puts6")}</h1>
          <p className="text-gray-700 text-[18px]">{t("puts7")}</p>
          <input
            type="text"
            className={`rounded-xl p-2 mt-2 w-full ${
              isError ? "border-2 border-red-500" : "border border-gray-300"
            }`}
            placeholder={t("puts8")}
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
            }}
          />
          {isError && <p className="mt-2 text-sm text-red-500">{t("puts9")}</p>}
        </div>
        <div className="w-[850px] flex flex-col mt-10 ml-10 rounded-4xl bg-white shadow-lg p-10">
          <h1 className="text-[28px] font-bold text-gray-700">{t("puts10")}</h1>
          <textarea
            name=""
            id=""
            className="p-2 mt-2 border border-gray-300 rounded-xl"
            placeholder={t("puts11")}
            rows="5"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          ></textarea>
        </div>

        <div className="w-[850px] flex flex-col mt-10 ml-10 rounded-4xl bg-white shadow-lg p-10">
          <h1 className="text-[28px] font-bold text-gray-700">
            {t("puts12")} <span className="text-red-500">*</span>
          </h1>
          <p className="text-gray-700 text-[18px] mt-2">{t("puts13")}</p>
          <textarea
            name="description"
            id="description"
            className={`border border-gray-300 rounded-xl p-4 mt-4 w-full h-[150px] focus:outline-none focus:ring-2 ${
              isError
                ? "border-red-500 focus:ring-red-500"
                : "focus:ring-blue-500"
            }`}
            placeholder={t("puts14")}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          ></textarea>
          {isError && (
            <p className="mt-2 text-sm text-red-500">{t("puts15")}</p>
          )}
          <p className="mt-2 text-sm text-gray-500">{desc.length}/5000</p>
        </div>
        <div className="w-[850px] flex flex-col mt-10 ml-10 rounded-4xl bg-white shadow-lg p-10">
          <h1 className="text-[28px] font-bold text-gray-700">{t("puts16")}</h1>
          <p className="text-gray-700 text-[18px]">{t("puts17")}</p>
          <input
            type="number"
            className="w-full p-2 mt-2 border border-gray-300 rounded-xl"
            placeholder={t("puts18")}
            value={price}
            onChange={(e) => {
              const value = e.target.value.replace(/[^0-9]/g, "");
              setPrice(value);
            }}
          />
          <p className="text-gray-700 text-[18px] mt-2">{t("puts19")}</p>
        </div>
        <div className="w-[850px] flex flex-col mt-10 ml-10 rounded-4xl bg-white shadow-lg p-10">
          <h1 className="text-[28px] font-bold text-gray-700">{t("puts20")}</h1>
          <input
            type="text"
            placeholder={t("menu5")}
            className="w-full p-2 mt-4 mb-4 border border-gray-300 rounded-lg"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
          <ul className="space-y-2">
            {filteredRegions.map((region, index) => (
              <li
                key={index}
                className={`p-2 rounded-lg cursor-pointer ${
                  selectedRegion === region
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
                onClick={() => setSelectedRegion(region)}
              >
                {region}
              </li>
            ))}
          </ul>
          {selectedRegion && (
            <p className="mt-4 text-gray-700">
              {t("puts21")} <strong>{selectedRegion}</strong>
            </p>
          )}
        </div>

        <div className="w-[850px] flex flex-col mt-10 ml-10 rounded-4xl bg-white shadow-lg p-10">
          <h1 className="text-[28px] font-bold text-gray-700">{t("puts21")}</h1>
          <p className="text-gray-700 text-[18px]">{t("puts22")}</p>
          <input
            type="tel"
            className={`border rounded-xl p-2 mt-2 w-full ${
              isVerified ? "border-green-500" : "border-gray-300"
            }`}
            placeholder="+998 90 123 45 67"
            value={formatPhoneNumber(phoneNumber)}
            onChange={(e) => {
              const value = e.target.value.replace(/[^\d]/g, "");
              setPhoneNumber(value);
            }}
            disabled={isVerified}
          />
          {isVerified && (
            <p className="mt-2 text-sm text-green-500">{t("puts23")}</p>
          )}
        </div>
        <div className="w-[850px] flex flex-col mt-10 ml-10 rounded-4xl bg-white shadow-lg p-10">
          <h1 className="text-[28px] font-bold text-gray-700">{t("puts24")}</h1>

          {/* Murojaat qiluvchi shaxs */}
          <div className="mt-6">
            <label className="block text-gray-700 text-[18px] font-bold mb-2">
              {t("puts25")} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={t("puts26")}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Email-manzil */}
          <div className="mt-6">
            <label className="block text-gray-700 text-[18px] font-bold mb-2">
              {t("puts27")}
            </label>
            <input
              type="email"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={t("puts29")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Kiritildi Tugmasi */}
          <p className="mt-4 text-green-500 text-[18px] font-bold">
            {messages}
          </p>
        </div>
        <div className="w-[850px] flex flex-col mt-10 ml-10 rounded-2xl bg-white shadow-lg px-10 py-5">
          <button
            className="px-6 py-2 text-white transition duration-300 bg-green-500 rounded-lg hover:bg-green-600"
            onClick={handlePost}
          >
            {t("puts30")}
          </button>
        </div>
      </div>
    </>
  );
}
