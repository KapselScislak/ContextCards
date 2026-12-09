import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { Sparkles, BookOpen, SkipForward, LoaderCircle } from "lucide-react";

import { SUPPORTED_LANGUAGES } from "../../constants/language";

import {
  LEVELS,
  TYPES,
  loadVocabulary,
  selectDailyWord,
} from "../../data/dailyWords";

import PronunciationButton from "../PronunciationButton";
import FavoriteButton from "../FavoriteButton";
import DailyWordDetails from "./DailyWordDetails";

const STORAGE_KEY = "contextcards-daily-word-settings";

const DEFAULT_SETTINGS = {
  language: "en",
  level: "advanced",
  type: "all",
};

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
        type: saved.language === "en" ? saved.type : "all",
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
      <div
        className="flex items-center justify-center
        gap-3 py-12 text-app-muted"
        role="status"
      >
        <LoaderCircle
          size={24}
          className="animate-spin text-brand
            motion-reduce:animate-none"
        />

        {t("dailyWord.loading")}
      </div>
    );
  }

  if (error) {
    return (
      <p className="text-sm text-red-600" role="alert">
        {t(error)}
      </p>
    );
  }

  if (!item) {
    return (
      <p className="py-6 text-sm text-app-muted">{t("dailyWord.exhausted")}</p>
    );
  }

  return (
    <div
      className="flex flex-col gap-5 border-0
      border-t border-solid border-app-border pt-5"
    >
      <div className="flex flex-wrap gap-2">
        <span
          className="rounded-lg bg-brand/10
          px-3 py-1 text-xs font-medium text-brand"
        >
          {item.level}
        </span>

        <span
          className="rounded-lg bg-app-bg
          px-3 py-1 text-xs font-medium text-app-muted"
        >
          {t(`dailyWord.types.${item.type}`)}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <h3
          className="text-3xl font-bold
          wrap-break-words text-app-text"
        >
          {item.word}
        </h3>

        <PronunciationButton word={item.word} language={item.language} />

        <div className="ml-auto">
          <FavoriteButton word={item.word} language={item.language} />
        </div>
      </div>

      <DailyWordDetails key={`${item.language}:${item.word}`} item={item} />

      <div className="flex flex-wrap gap-3">
        <Link
          to={{
            pathname: "/dictionary",
            search: `?${new URLSearchParams({
              word: item.word,
              language: item.language,
            })}`,
          }}
          className="inline-flex items-center gap-2
            rounded-xl bg-brand px-4 py-3 text-sm
            font-medium text-white transition-colors
            hover:bg-brand-hover"
        >
          <BookOpen size={18} />
          {t("dailyWord.openDictionary")}
        </Link>

        <button
          type="button"
          onClick={handleSkip}
          className="inline-flex items-center gap-2
            rounded-xl border border-solid
            border-app-border bg-app-surface px-4 py-3
            text-sm font-medium text-app-muted
            transition-colors hover:bg-app-bg hover:text-brand"
        >
          <SkipForward size={18} />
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

  const selectClass =
    "w-full rounded-lg border border-solid " +
    "border-app-border bg-app-surface px-3 py-2.5 text-sm " +
    "text-app-text focus:border-brand focus:outline-none";

  return (
    <section
      className="flex flex-col gap-5 rounded-2xl
      border border-solid border-app-border
      bg-app-surface p-5 shadow-sm sm:p-6"
    >
      <header className="flex items-center gap-3">
        <div
          className="flex size-12 shrink-0 items-center
          justify-center rounded-xl bg-brand/10 text-brand"
        >
          <Sparkles size={24} />
        </div>

        <div>
          <h2 className="text-xl font-semibold text-app-text">
            {t("dailyWord.title")}
          </h2>

          <p className="text-sm text-app-muted">{t("dailyWord.description")}</p>
        </div>
      </header>

      <div
        className="grid gap-3 sm:grid-cols-2
        lg:grid-cols-3"
      >
        <div className="flex flex-col gap-2">
          <label
            htmlFor="daily-language"
            className="text-sm font-medium text-app-muted"
          >
            {t("dictionary.learningLanguage")}
          </label>

          <select
            id="daily-language"
            value={language}
            className={selectClass}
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

        <div className="flex flex-col gap-2">
          <label
            htmlFor="daily-level"
            className="text-sm font-medium text-app-muted"
          >
            {t("dailyWord.level")}
          </label>

          <select
            id="daily-level"
            value={level}
            className={selectClass}
            onChange={(event) =>
              setSettings((previous) => ({
                ...previous,
                level: event.target.value,
              }))
            }
          >
            {LEVELS.map((item) => (
              <option key={item} value={item}>
                {t(`dailyWord.levels.${item}`)}
              </option>
            ))}
          </select>
        </div>

        {language === "en" && (
          <div className="flex flex-col gap-2">
            <label
              htmlFor="daily-type"
              className="text-sm font-medium text-app-muted"
            >
              {t("dailyWord.type")}
            </label>

            <select
              id="daily-type"
              value={type}
              className={selectClass}
              onChange={(event) =>
                setSettings((previous) => ({
                  ...previous,
                  type: event.target.value,
                }))
              }
            >
              {TYPES.map((item) => (
                <option key={item} value={item}>
                  {t(`dailyWord.types.${item}`)}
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
