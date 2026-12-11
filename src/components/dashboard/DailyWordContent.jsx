import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { SkipForward, LoaderCircle } from "lucide-react";

import { loadVocabulary, selectDailyWord } from "../../data/dailyWords";
import DailyWordDetails from "./DailyWordDetails";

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
        <LoaderCircle
          size={24}
          className="animate-spin text-brand motion-reduce:animate-none"
          aria-hidden="true"
        />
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
        {t(
          vocabulary.length === 0
            ? "dailyWord.noVocabulary"
            : "dailyWord.exhausted",
        )}
      </p>
    );
  }

  return (
    <div className="daily-word-content">
      <div className="daily-word-badges">
        <span className="daily-word-level">{item.level}</span>
        <span className="daily-word-type">
          {t(`dailyWord.types.${item.type}`)}
        </span>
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

export default DailyWordContent;
