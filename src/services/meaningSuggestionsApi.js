const GOOGLE_URL = "https://translate.googleapis.com/translate_a/single";

const cache = new Map();

export function getTargetLanguage(language, interfaceLanguage) {
  if (language === interfaceLanguage) {
    return language === "en" ? "pl" : "en";
  }

  return interfaceLanguage;
}

async function fetchMeanings(word, language, targetLanguage) {
  const params = new URLSearchParams({
    client: "gtx",
    sl: language,
    tl: targetLanguage,
    hl: "en",
    q: word,
  });

  // Główne tłumaczenie
  params.append("dt", "t");

  // Dodatkowe znaczenia słownikowe
  params.append("dt", "bd");

  const response = await fetch(`${GOOGLE_URL}?${params}`, {
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error("errors.translation");
  }

  const data = await response.json();

  const source = {
    label: "Google Translate",
    url: "https://translate.google.com/",
  };

  const suggestions = [];

  // Pobieranie dodatkowych tłumaczeń

  if (Array.isArray(data[1])) {
    for (const group of data[1]) {
      const partOfSpeech = group?.[0] ?? "";
      const meanings = group?.[1];

      if (!Array.isArray(meanings)) continue;

      for (const meaning of meanings) {
        if (typeof meaning !== "string" || !meaning.trim()) {
          continue;
        }

        suggestions.push({
          meaning: meaning.trim(),
          partOfSpeech,
          definition: "",
          source,
        });
      }
    }
  }

  // Pobieranie głównego tłumaczenia

  const mainTranslation = Array.isArray(data[0])
    ? data[0]
        .map((item) => item?.[0] ?? "")
        .join("")
        .trim()
    : "";

  if (mainTranslation) {
    const matchingSuggestion = suggestions.find(
      (item) => item.meaning.toLowerCase() === mainTranslation.toLowerCase(),
    );

    suggestions.unshift({
      meaning: mainTranslation,
      partOfSpeech: matchingSuggestion?.partOfSpeech ?? "",
      definition: "",
      source,
    });
  }

  // Usuwanie powtarzających się tłumaczeń

  const seen = new Set();

  const uniqueSuggestions = suggestions.filter((item) => {
    const key = item.meaning.toLowerCase();

    if (seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  });

  if (uniqueSuggestions.length === 0) {
    throw new Error("errors.translation");
  }

  const filteredSuggestions = uniqueSuggestions.filter(
    (item) => item.meaning.toLowerCase() !== word.toLowerCase(),
  );

  return (
    filteredSuggestions.length > 0 ? filteredSuggestions : uniqueSuggestions
  ).slice(0, 10);
}

export function searchMeanings(word, language, targetLanguage) {
  const normalizedWord = word.trim();

  if (!normalizedWord) {
    return Promise.resolve([]);
  }

  const key = JSON.stringify([normalizedWord, language, targetLanguage]);

  if (!cache.has(key)) {
    const request = fetchMeanings(
      normalizedWord,
      language,
      targetLanguage,
    ).catch((error) => {
      cache.delete(key);
      throw error;
    });

    cache.set(key, request);
  }

  return cache.get(key);
}
