import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Sparkles, SkipForward, LoaderCircle } from "lucide-react";

import { SUPPORTED_LANGUAGES } from "../../constants/language";
import {
  LEVELS,
  TYPES,
  loadVocabulary,
  selectDailyWord,
} from "../../data/dailyWords";
import DailyWordDetails from "./DailyWordDetails";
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

function DailyWordContent({ language, level, type }) {
  const { t } = useTranslation();
  const [vocabulary, setVocabulary] = useState([]);
  const [item, setItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadWord() {
      try {
        const words = await loadVocabulary(
          language,
          level,
          type,
          controller.signal,
        );
        if (controller.signal.aborted) return;

        const selected = selectDailyWord(words, language, level, type);
        setVocabulary(words);
        setItem(selected);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(error);
          setError("dailyWord.loadError");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadWord();
    return () => controller.abort();
  }, [language, level, type]);

  function handleSkip() {
    try {
      const nextWord = selectDailyWord(vocabulary, language, level, type, true);
      setItem(nextWord);
    } catch (error) {
      console.error(error);
      setError("dailyWord.loadError");
    }
  }

  if (isLoading) {
    return (
      <div className="daily-word-status" role="status">
        <LoaderCircle size={24} className="animate-spin text-brand motion-reduce:animate-none" aria-hidden="true" />
        {t("dailyWord.loading")}
      </div>
    );
  }

  if (error) {
    return (
      <p className="daily-word-status text-red-600" role="alert">
        {t(error)}
      </p>
    );
  }

  if (!item) {
    return (
      <p className="daily-word-status" role="status">
        {t(vocabulary.length === 0 ? "dailyWord.noVocabulary" : "dailyWord.exhausted")}
      </p>
    );
  }

  return (
    <div className="daily-word-content">
      <div className="daily-word-badges">
        <span className="daily-word-level">{item.level}</span>
        <span className="daily-word-type">{t(`dailyWord.types.${item.type}`)}</span>
      </div>

      <DailyWordDetails key={`${item.language}:${item.word}`} item={item} />

      <div className="daily-word-actions">
        <button type="button" onClick={handleSkip} className="daily-word-skip">
          <SkipForward size={18} aria-hidden="true" />
          {t("dailyWord.skip")}
        </button>
      </div>
    </div>
  );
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

      <div className={`daily-word-filters${language === "en" ? " daily-word-filters-english" : ""}`}>
        <div className="daily-word-field">
          <label htmlFor="daily-language">{t("vocabulary.learningLanguage")}</label>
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
                setSettings((previous) => ({ ...previous, type: event.target.value }))
              }
            >
              {TYPES.map((item) => (
                <option key={item} value={item} disabled={!isTypeAvailable(level, item)}>
                  {t(`dailyWord.types.${item}`)}
                  {!isTypeAvailable(level, item) ? ` — ${t("dailyWord.unavailable")}` : ""}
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
