const BASE_URL = "https://api.wiktapi.dev/v1/en/search";

function getMatchRank(word, query) {
  if (word === query) return 0;
  if (word.startsWith(query)) return 1;

  const lowerWord = word.toLowerCase();
  const lowerQuery = query.toLowerCase();

  if (lowerWord === lowerQuery) return 2;
  if (lowerWord.startsWith(lowerQuery)) return 3;

  return 4;
}

export async function searchSuggestions(query, language, signal) {
  const normalizedQuery = query.trim();

  const params = new URLSearchParams({
    q: normalizedQuery,
    lang: language,
  });

  const response = await fetch(`${BASE_URL}?${params}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error("errors.suggestions");
  }

  const data = await response.json();

  if (!Array.isArray(data.results)) {
    throw new Error("errors.suggestions");
  }

  const words = data.results
    .map((item) => item.word)
    .filter((word) => typeof word === "string" && word.length > 0);

  return [...new Set(words)]
    .sort((a, b) => {
      const difference =
        getMatchRank(a, normalizedQuery) - getMatchRank(b, normalizedQuery);

      return difference || a.length - b.length;
    })
    .slice(0, 7);
}
