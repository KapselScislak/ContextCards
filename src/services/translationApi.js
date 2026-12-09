const BASE_URL = "https://api.mymemory.translated.net/get";

const translationCache = new Map();

export async function translateText(text, from, to) {
  const normalizedText = text.trim();

  if (!normalizedText || from === to) {
    return normalizedText;
  }

  const cacheKey = JSON.stringify([from, to, normalizedText]);

  if (translationCache.has(cacheKey)) {
    return translationCache.get(cacheKey);
  }

  if (new TextEncoder().encode(normalizedText).length > 500) {
    throw new Error("errors.translationTooLong");
  }

  const params = new URLSearchParams({
    q: normalizedText,
    langpair: `${from}|${to}`,
  });

  const response = await fetch(`${BASE_URL}?${params}`, {
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error("errors.translation");
  }

  const data = await response.json();

  if (
    Number(data.responseStatus) !== 200 ||
    !data.responseData?.translatedText
  ) {
    throw new Error("errors.translation");
  }

  const translation = data.responseData.translatedText;

  translationCache.set(cacheKey, translation);

  return translation;
}
