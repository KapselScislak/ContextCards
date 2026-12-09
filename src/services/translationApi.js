const BASE_URL = "https://translate.googleapis.com/translate_a/single";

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

  const params = new URLSearchParams({
    client: "gtx",
    sl: from,
    tl: to,
    dt: "t",
    q: normalizedText,
  });

  const response = await fetch(`${BASE_URL}?${params}`, {
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error("errors.translation");
  }

  const data = await response.json();

  if (!Array.isArray(data?.[0])) {
    throw new Error("errors.translation");
  }

  const translation = data[0]
    .map((item) => item?.[0] ?? "")
    .join("")
    .trim();

  if (!translation) {
    throw new Error("errors.translation");
  }

  translationCache.set(cacheKey, translation);

  return translation;
}
