import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Sparkles } from "lucide-react";

import { SUPPORTED_LANGUAGES } from "../../constants/language";
import { LEVELS, TYPES } from "../../data/dailyWords";
import DailyWordContent from "./DailyWordContent";
import "./daily-word.css";

const STORAGE_KEY = "contextcards-daily-word-settings";

const DEFAULT_SETTINGS = {
  language: "en",
  level: "advanced",
  type: "all",
};

function isTypeAvailable(level, type) {
  return !(
    level === "advanced" &&
    (type === "phrasal" || type === "collocation")
  );
}

function loadSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const validLanguage = SUPPORTED_LANGUAGES.some(
      (item) => item.code === saved?.language,
    );

    if (
      validLanguage &&
      LEVELS.includes(saved?.level) &&
      TYPES.includes(saved?.type)
    ) {
      return {
        ...saved,
        type:
          saved.language === "en" && isTypeAvailable(saved.level, saved.type)
            ? saved.type
            : "all",
      };
    }
  } catch {
    return DEFAULT_SETTINGS;
  }
  return DEFAULT_SETTINGS;
}

function DailyWordCard() {
  const { t } = useTranslation();
  const [settings, setSettings] = useState(loadSettings);
  const { language, level, type } = settings;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (error) {
      console.warn("Could not save settings:", error);
    }
  }, [settings]);

  return (
    <section className="daily-word-card" aria-labelledby="daily-word-title">
      <header className="daily-word-header">
        <div className="daily-word-icon">
          <Sparkles size={24} aria-hidden="true" />
        </div>
        <div>
          <h2 id="daily-word-title">{t("dailyWord.title")}</h2>
          <p>{t("dailyWord.description")}</p>
        </div>
      </header>

      <div
        className={`daily-word-filters${language === "en" ? " daily-word-filters-english" : ""}`}
      >
        <div className="daily-word-field">
          <label htmlFor="daily-language">
            {t("vocabulary.learningLanguage")}
          </label>
          <select
            id="daily-language"
            value={language}
            onChange={(event) =>
              setSettings((previous) => ({
                ...previous,
                language: event.target.value,
                type: "all",
              }))
            }
          >
            {SUPPORTED_LANGUAGES.map((item) => (
              <option key={item.code} value={item.code}>
                {t(`languages.${item.code}`)}
              </option>
            ))}
          </select>
        </div>

        <div className="daily-word-field">
          <label htmlFor="daily-level">{t("dailyWord.level")}</label>
          <select
            id="daily-level"
            value={level}
            onChange={(event) => {
              const nextLevel = event.target.value;
              setSettings((previous) => ({
                ...previous,
                level: nextLevel,
                type: isTypeAvailable(nextLevel, previous.type)
                  ? previous.type
                  : "all",
              }));
            }}
          >
            {LEVELS.map((item) => (
              <option key={item} value={item}>
                {t(`dailyWord.levels.${item}`)}
              </option>
            ))}
          </select>
        </div>

        {language === "en" && (
          <div className="daily-word-field">
            <label htmlFor="daily-type">{t("dailyWord.type")}</label>
            <select
              id="daily-type"
              value={type}
              onChange={(event) =>
                setSettings((previous) => ({
                  ...previous,
                  type: event.target.value,
                }))
              }
            >
              {TYPES.map((item) => (
                <option
                  key={item}
                  value={item}
                  disabled={!isTypeAvailable(level, item)}
                >
                  {t(`dailyWord.types.${item}`)}
                  {!isTypeAvailable(level, item)
                    ? ` — ${t("dailyWord.unavailable")}`
                    : ""}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <DailyWordContent
        key={`${language}:${level}:${type}`}
        language={language}
        level={level}
        type={type}
      />
    </section>
  );
}

export default DailyWordCard;
