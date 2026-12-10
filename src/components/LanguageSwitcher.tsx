"use client";

import React from "react";
import { useLanguage } from "../contexts/LanguageContext";

// Flags are served from /public/flags so they never depend on a third-party host.
const options = [
  { code: "en", label: "English", short: "EN", flag: "/flags/us.svg" },
  { code: "pt", label: "Português", short: "PT", flag: "/flags/br.svg" },
] as const;

const LanguageSwitcher = () => {
  const { language, changeLanguage } = useLanguage();

  return (
    <div className="bl-lang" role="group" aria-label="Language / Idioma">
      {options.map((option) => (
        <button
          key={option.code}
          type="button"
          onClick={() => changeLanguage(option.code)}
          aria-pressed={language === option.code}
          aria-label={option.label}
          title={option.label}
          className="bl-lang-btn"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={option.flag} alt="" width={18} height={18} />
          <span>{option.short}</span>
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
