
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import pl from "./locales/pl.json";
import en from "./locales/en.json";

const LANGUAGE_KEY = "contextcards-language";

const savedLanguage = localStorage.getItem(LANGUAGE_KEY);

const initialLanguage = ["pl", "en"].includes(savedLanguage)
  ? savedLanguage
  : "pl";

i18n.on("languageChanged", (language) => {
  localStorage.setItem(LANGUAGE_KEY, language);
  document.documentElement.lang = language;
});

i18n.use(initReactI18next).init({
  resources: {
    pl: { translation: pl },
    en: { translation: en },
  },

  lng: initialLanguage,
  fallbackLng: "pl",
  supportedLngs: ["pl", "en"],

  interpolation: {
    escapeValue: false,
  },
});

export default i18n;