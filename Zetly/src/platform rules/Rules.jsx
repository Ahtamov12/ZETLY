import React, { useState } from "react";
import { useTranslation } from "react-i18next";

export default function Rules() {
  const { t, i18n } = useTranslation();
  const [selectedLang, setSelectedLang] = useState(i18n.language);

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    setSelectedLang(lang);
    console.log(lang);
  };

  return (
    <div className="max-w-4xl p-8 mx-auto my-10 bg-white shadow-lg rounded-2xl dark:bg-gray-900 dark:text-gray-100">
      <h1 className="mb-6 text-3xl font-bold text-center text-cyan-900 dark:text-cyan-300">
        {t("rules")}
      </h1>
      <p className="mb-8 text-sm text-center text-gray-500">{t("rules1")}</p>
      <div className="space-y-6 text-lg leading-relaxed">
        <p>{t("rules2")}</p>
        <h2 className="mt-8 mb-2 text-xl font-semibold text-cyan-800 dark:text-cyan-200">
          {t("rules3")}
        </h2>
        <ul className="pl-6 space-y-2 list-disc">
          <li>
            <b>{t("rules4")}</b>
          </li>
          <li>
            <b>{t("rules5")}</b>
          </li>
          <li>
            <b>{t("rules6")}</b>
          </li>
          <li>
            <b>{t("rules7")}</b>
          </li>
          <li>
            <b>{t("rules8")}</b>
          </li>
          <li>
            <b>{t("rules9")}</b>
          </li>
          <li>
            <b>{t("rules10")}</b>
          </li>
          <li>
            <b>{t("rules11")}</b>
          </li>
          <li>
            <b>{t("rules12")}</b>
          </li>
          <li>
            <b>{t("rules13")}</b>
          </li>
          <li>
            <b>{t("rules14")}</b>
          </li>
        </ul>
        <h2 className="mt-8 mb-2 text-xl font-semibold text-cyan-800 dark:text-cyan-200">
          {t("rules15")}
        </h2>
        <p>{t("rules16")}</p>
        <h2 className="mt-8 mb-2 text-xl font-semibold text-cyan-800 dark:text-cyan-200">
          {t("rules17")}
        </h2>
        <ul className="pl-6 space-y-2 list-disc">
          <li>{t("rules18")}</li>
          <li>{t("rules19")}</li>
          <li>{t("rules20")}</li>
          <li>{t("rules21")}</li>
        </ul>
        <h2 className="mt-8 mb-2 text-xl font-semibold text-cyan-800 dark:text-cyan-200">
          {t("rules22")}
        </h2>
        <p>{t("rules23")}</p>
        <p>{t("rules24")}</p>
        <p>{t("rules25")}</p>
      </div>
    </div>
  );
}
