// Pobieranie, tłumacznie, filtrowanie i wyświetlanie podpowiedzi

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { LoaderCircle, Sparkles, Plus } from "lucide-react";

import {
  searchMeanings,
  getTargetLanguage,
} from "../services/meaningSuggestionsApi";

function MeaningSuggestions({ word, language, onSelect }) {
  const { t, i18n } = useTranslation();

  const targetLanguage = getTargetLanguage(
    language,
    i18n.resolvedLanguage || "pl",
  );

  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    searchMeanings(word, language, targetLanguage)
      .then((items) => {
        if (active) {
          setSuggestions(items);
          setError("");
        }
      })
      .catch(() => {
        if (active) {
          setError("cards.suggestionsError");
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [word, language, targetLanguage]);

  if (isLoading) {
    return (
      <div
        className="flex items-center gap-2
          rounded-xl bg-app-bg p-3 text-sm text-app-muted"
      >
        <LoaderCircle size={16} className="animate-spin" />
        {t("cards.loadingSuggestions")}
      </div>
    );
  }

  if (error) {
    return <p className="text-sm text-app-muted">{t(error)}</p>;
  }

  if (suggestions.length === 0) {
    return <p className="text-sm text-app-muted">{t("cards.noSuggestions")}</p>;
  }

  return (
    <div
      className="overflow-hidden rounded-xl
        border border-solid border-app-border"
    >
      <header
        className="flex items-center gap-2
          bg-brand/5 px-4 py-3 text-sm
          font-medium text-brand"
      >
        <Sparkles size={16} />

        {t("cards.suggestedMeanings")}
        {" · "}
        {t(`languages.${targetLanguage}`)}
      </header>

      {suggestions.map((item) => (
        <button
          key={item.meaning}
          type="button"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onSelect(item)}
          className="flex w-full items-center gap-3
            border-0 border-b border-solid border-app-border
            bg-app-surface p-4 text-left
            last:border-b-0 hover:bg-brand/5"
        >
          <span className="flex-1 font-medium text-app-text">
            {item.meaning}
          </span>

          <Plus size={18} className="shrink-0 text-brand" />
        </button>
      ))}

      {suggestions[0]?.source?.url && (
        <footer
          className="bg-app-bg px-4 py-2
            text-xs text-app-muted"
        >
          <a
            href={suggestions[0].source.url}
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
          >
            {t("dictionary.source")}: {suggestions[0].source.label}
          </a>
        </footer>
      )}
    </div>
  );
}

export default MeaningSuggestions;
