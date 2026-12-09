import { useState } from "react";
import { useTranslation } from "react-i18next";

import PageHeader from "../components/PageHeader";
import DictionarySearch from "../components/dictionary/DictionarySearch";
import DictionaryState from "../components/dictionary/DictionaryState";
import DictionaryResult from "../components/dictionary/DictionaryResult";

import {
  DEFAULT_LEARNING_LANGUAGE,
  SUPPORTED_LANGUAGES,
} from "../constants/language";
import { searchWord } from "../services/dictionaryApi";
import { useSearchParams } from "react-router";

function Dictionary() {
  const { t } = useTranslation();

  const [searchParams] = useSearchParams();

  const requestedLanguage = searchParams.get("language");

  const initialLanguage = SUPPORTED_LANGUAGES.some(
    (item) => item.code === requestedLanguage,
  )
    ? requestedLanguage
    : DEFAULT_LEARNING_LANGUAGE;

  const [query, setQuery] = useState(searchParams.get("word") || "");

  const [language, setLanguage] = useState(initialLanguage);
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(word) {
    if (!word.trim() || isLoading) return;

    setQuery(word);
    setIsLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await searchWord(word, language);
      setResult(data);
    } catch (error) {
      if (error.name === "TimeoutError") {
        setError("errors.timeout");
      } else if (error.message.startsWith("errors.")) {
        setError(error.message);
      } else {
        setError("errors.generic");
      }
    } finally {
      setIsLoading(false);
    }
  }

  function handleLanguageChange(newLanguage) {
    setLanguage(newLanguage);
    setQuery("");
    setResult(null);
    setError("");
  }

  return (
    <>
      <PageHeader
        title={t("dictionary.title")}
        description={t("dictionary.description")}
      />

      <div className="flex flex-col gap-6">
        <DictionarySearch
          query={query}
          language={language}
          isLoading={isLoading}
          onQueryChange={setQuery}
          onLanguageChange={handleLanguageChange}
          onSearch={handleSearch}
        />

        <DictionaryState
          isLoading={isLoading}
          error={error}
          hasResult={Boolean(result)}
        />

        {result && <DictionaryResult result={result} />}
      </div>
    </>
  );
}

export default Dictionary;
