const translationCache = new Map();

export async function translateText(text, from, to) {
  const normalizedText = text.trim();

  if (!normalizedText || from === to) {
    return normalizedText;
  }

  const key = JSON.stringify([from, to, normalizedText]);

  if (!translationCache.has(key)) {
    const request = fetch("/api/translate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: normalizedText,
        from,
        to,
      }),
      signal: AbortSignal.timeout(15000),
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("errors.translation");
        }

        const data = await response.json();

        if (!data.translation) {
          throw new Error("errors.translation");
        }

        return data.translation;
      })
      .catch((error) => {
        translationCache.delete(key);
        throw error;
      });

    translationCache.set(key, request);
  }

  return translationCache.get(key);
}
