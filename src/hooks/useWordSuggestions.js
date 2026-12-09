import { useState, useEffect } from "react";
import { searchSuggestions } from "../services/suggestionsApi";

export function useWordSuggestions(query, language, enabled) {
  const [result, setResult] = useState(null);

  const normalizedQuery = query.trim();
  const requestKey = `${language}:${normalizedQuery}`;

  useEffect(() => {
    if (!enabled || normalizedQuery.length < 2) {
      return;
    }

    const controller = new AbortController();

    const timeoutId = setTimeout(async () => {
      try {
        const words = await searchSuggestions(
          normalizedQuery,
          language,
          controller.signal,
        );

        if (!controller.signal.aborted) {
          setResult({
            key: requestKey,
            words,
            error: "",
          });
        }
      } catch {
        if (!controller.signal.aborted) {
          setResult({
            key: requestKey,
            words: [],
            error: "errors.suggestions",
          });
        }
      }
    }, 350);

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [normalizedQuery, language, enabled, requestKey]);

  if (!enabled || normalizedQuery.length < 2 || result?.key !== requestKey) {
    return {
      suggestions: [],
      suggestionsError: "",
    };
  }

  return {
    suggestions: result.words,
    suggestionsError: result.error,
  };
}
