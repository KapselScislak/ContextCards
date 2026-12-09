import { translateText } from "./translationApi";

const cache = new Map();

export function getTargetLanguage(language, interfaceLanguage) {
  if (language === interfaceLanguage) {
    return language === "en" ? "pl" : "en";
  }

  return interfaceLanguage;
}

async function fetchMeanings(word, language, targetLanguage) {
  const translation = await translateText(word, language, targetLanguage);

  return [
    {
      meaning: translation,
      partOfSpeech: "",
      source: {
        label: "MyMemory",
        url: "https://mymemory.translated.net/",
      },
    },
  ];
}

export function searchMeanings(word, language, targetLanguage) {
  const normalizedWord = word.trim();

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
