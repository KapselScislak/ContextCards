const BASE_URL = "https://freedictionaryapi.com/api/v1/entries";

export async function searchWord(word, language) {
  const normalizedWord = word.trim();

  if (!normalizedWord) {
    throw new Error("errors.emptyWord");
  }

  const url = `${BASE_URL}/${language}/${encodeURIComponent(normalizedWord)}?translations=true`;

  const response = await fetch(url, {
    signal: AbortSignal.timeout(10000),
  });

  if (response.status === 404) {
    throw new Error("errors.notFound");
  }

  if (!response.ok) {
    throw new Error("errors.generic");
  }

  const data = await response.json();

  if (!Array.isArray(data.entries) || data.entries.length === 0) {
    throw new Error("errors.notFound");
  }

  return data;
}
