// Formularz wyszukiwania, wybór języka, logika podpowiedzi
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Globe, Search } from "lucide-react";

import { SUPPORTED_LANGUAGES } from "../../constants/language";
import { useWordSuggestions } from "../../hooks/useWordSuggestions";
import WordSuggestions from "./WordSuggestions";

function DictionarySearch({
  query,
  language,
  isLoading,
  onQueryChange,
  onLanguageChange,
  onSearch,
}) {
  const { t } = useTranslation();

  const [showSuggestions, setShowSuggestions] = useState(false);

  const { suggestions, suggestionsError } = useWordSuggestions(
    query,
    language,
    showSuggestions && !isLoading
  );

  function handleSubmit(event) {
    event.preventDefault();
    setShowSuggestions(false);
    onSearch(query);
  }

  function handleSuggestionSelect(word) {
    setShowSuggestions(false);
    onSearch(word);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-2xl
        border border-solid border-app-border
        bg-app-surface p-4 shadow-sm sm:p-6"
    >
      <div className="flex w-full flex-col gap-2 sm:max-w-60">
        <label
          htmlFor="learning-language"
          className="flex items-center gap-2 text-sm
            font-medium text-app-muted"
        >
          <Globe size={16} />
          {t("dictionary.learningLanguage")}
        </label>

        <select
          id="learning-language"
          value={language}
          onChange={(event) => {
            setShowSuggestions(false);
            onLanguageChange(event.target.value);
          }}
          disabled={isLoading}
          className="w-full rounded-lg border border-solid
            border-app-border bg-app-surface px-3 py-2.5
            text-sm text-app-text focus:border-brand
            focus:outline-none disabled:opacity-60"
        >
          {SUPPORTED_LANGUAGES.map((item) => (
            <option key={item.code} value={item.code}>
              {t(`languages.${item.code}`)}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col items-start gap-3 sm:flex-row">
        <div
          className="relative w-full min-w-0 flex-1"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setShowSuggestions(false);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setShowSuggestions(false);
            }
          }}
        >
          <div
            className="flex min-h-12 items-center gap-3
              rounded-xl border border-solid border-app-border
              bg-app-surface px-4
              focus-within:border-brand"
          >
            <Search
              size={21}
              className="shrink-0 text-app-muted"
            />

            <input
              type="text"
              value={query}
              onChange={(event) => {
                onQueryChange(event.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder={t("dictionary.placeholder")}
              aria-label={t("dictionary.searchLabel")}
              disabled={isLoading}
              autoComplete="off"
              className="min-w-0 flex-1 border-0 bg-transparent
                py-3 text-app-text outline-none
                placeholder:text-app-muted disabled:opacity-60"
            />
          </div>

          {showSuggestions && suggestions.length > 0 && (
            <WordSuggestions
              suggestions={suggestions}
              onSelect={handleSuggestionSelect}
            />
          )}

          {showSuggestions && suggestionsError && (
            <div className="pt-2 text-xs text-app-muted" role="status">
              {t(suggestionsError)}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="min-h-12 w-full min-w-30 rounded-xl border-0
            bg-brand px-6 py-3 font-medium text-white
            transition-colors hover:bg-brand-hover
            disabled:cursor-not-allowed disabled:opacity-50
            sm:w-auto"
        >
          {isLoading
            ? t("dictionary.searching")
            : t("dictionary.search")}
        </button>
      </div>
    </form>
  );
}

export default DictionarySearch;
