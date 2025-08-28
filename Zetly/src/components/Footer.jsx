import React from "react";
import { FaFacebookF } from "react-icons/fa";
import { IoLogoLinkedin } from "react-icons/io";
import { RiInstagramFill, RiTelegram2Fill } from "react-icons/ri";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <div className="py-6 bg-white dark:bg-gray-900">
      <div className="flex flex-col items-center justify-center mx-auto text-black max-w-7xl">
        <div className="flex flex-col items-center justify-between w-full gap-5 px-5 sm:flex-row">
          {/* Chap tomon: Logo va Zetly */}
          <div className="flex items-center justify-center w-full sm:w-1/3 sm:justify-start">
            <img className="max-w-[100px]" src="imgs/Navbar.png" alt="Logo" />
            <span className="ml-3 text-3xl font-bold dark:text-white">
              Zetly
            </span>
          </div>

          {/* O'rta qism: Linklar */}
          <div className="flex flex-col items-center justify-center w-full gap-5 text-center sm:flex-row ">
            <Link
              className="text-gray-700 text-[18px] hover:underline dark:text-white"
              to={"/aboutus"}
            >
              Biz haqimizda
            </Link>
            <Link
              onClick={() => window.open("https://t.me/Akhtamov_11", "_blank")}
              className="text-gray-700 text-[18px] hover:underline dark:text-white"
            >
              Qo'llab-quvvatlash
            </Link>
            <Link
              to={"/rules"}
              className="text-gray-700 text-[18px] hover:underline dark:text-white"
            >
              Platforma qoidalari
            </Link>
          </div>

          {/* O'ng tomon: Ijtimoiy tarmoqlar */}
          <div className="flex justify-center w-full mt-4 sm:justify-end sm:w-1/3 sm:mt-0">
            <div className="flex space-x-4 text-gray-500">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <RiInstagramFill size={20} />
              </a>
              <a href="https://t.me" target="_blank" rel="noopener noreferrer">
                <RiTelegram2Fill size={20} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IoLogoLinkedin size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
