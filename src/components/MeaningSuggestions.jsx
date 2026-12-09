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
      .then((data) => {
        if (active) {
          setSuggestions(data);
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
        role="status"
        className="flex items-center gap-2
          rounded-xl border border-solid border-app-border
          bg-app-surface p-4 text-sm text-app-muted"
      >
        <LoaderCircle
          size={18}
          className="animate-spin text-brand
            motion-reduce:animate-none"
        />

        {t("cards.loadingSuggestions")}
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-solid
          border-app-border p-4 text-sm text-red-600"
      >
        {t(error)}
      </div>
    );
  }

  if (suggestions.length === 0) {
    return (
      <div className="p-3 text-sm text-app-muted">
        {t("cards.noSuggestions")}
      </div>
    );
  }

  const source = suggestions[0].source;

  return (
    <div
      className="overflow-hidden rounded-xl
        border border-solid border-app-border
        bg-app-surface shadow-sm"
    >
      <header
        className="flex flex-wrap items-center gap-2
          border-0 border-b border-solid
          border-app-border p-3"
      >
        <Sparkles size={16} className="text-brand" />

        <span className="text-sm font-semibold text-app-text">
          {t("cards.suggestedMeanings")}
        </span>

        <span
          className="rounded-md bg-brand/10
            px-2 py-1 text-xs text-brand"
        >
          {t(`languages.${targetLanguage}`)}
        </span>
      </header>

      <div className="max-h-80 overflow-y-auto p-2">
        {suggestions.map((item) => (
          <button
            key={JSON.stringify([item.meaning, item.partOfSpeech])}
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => onSelect(item)}
            className="flex w-full items-center
              justify-between gap-3 rounded-lg
              border-0 bg-transparent p-3 text-left
              transition-colors hover:bg-app-bg"
          >
            <div className="flex min-w-0 flex-col gap-1">
              <span
                lang={targetLanguage}
                className="font-semibold wrap-break-words
                  text-app-text"
              >
                {item.meaning}
              </span>

              {item.partOfSpeech && (
                <span className="text-xs font-medium text-brand">
                  {t(`partsOfSpeech.${item.partOfSpeech}`, {
                    defaultValue: item.partOfSpeech,
                  })}
                </span>
              )}

              {item.definition && (
                <span
                  lang="en"
                  className="text-xs leading-relaxed
                    wrap-break-words text-app-muted"
                >
                  {item.definition}
                </span>
              )}

              {item.source.label === "Google Translate" && (
                <span className="text-xs text-app-muted">
                  {t("dictionary.machineTranslation")}
                </span>
              )}
            </div>

            <Plus size={18} className="shrink-0 text-brand" />
          </button>
        ))}
      </div>

      <footer
        className="border-0 border-t border-solid
          border-app-border p-3 text-xs text-app-muted"
      >
        {t("dictionary.source")}:{" "}
        <a
          href={source.url}
          target="_blank"
          rel="noreferrer"
          className="text-brand hover:underline"
        >
          {source.label}
        </a>
        {source.license && <span> · {source.license}</span>}
      </footer>
    </div>
  );
}

export default MeaningSuggestions;
