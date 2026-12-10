import { translateText } from "./translationApi";

export function getTargetLanguage(language, interfaceLanguage) {
  if (language === interfaceLanguage) {
    return language === "en" ? "pl" : "en";
  }

  return interfaceLanguage;
}

export async function searchMeanings(word, language, targetLanguage) {
  const normalizedWord = word.trim();

  if (!normalizedWord) {
    return [];
  }

  const meaning = await translateText(normalizedWord, language, targetLanguage);

  return [
    {
      meaning,
      partOfSpeech: "",
      definition: "",
      source: {
        label: "DeepL",
        url: "https://www.deepl.com/translator",
      },
    },
  ];
}
