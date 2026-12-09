const STORAGE_KEY = "contextcards-study-history";

export function loadStudyHistory() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const history = JSON.parse(saved);

    return Array.isArray(history) ? history : [];
  } catch {
    return [];
  }
}

export function saveStudyRound({ deckName, knownCount, reviewCount }) {
  const history = loadStudyHistory();

  const round = {
    id: crypto.randomUUID(),
    deckName,
    knownCount,
    reviewCount,
    completedAt: Date.now(),
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...history, round]));
  } catch (error) {
    console.warn("Could not save study results:", error);
  }
}

export function calculateStudyStats(history) {
  const knownCount = history.reduce(
    (total, round) => total + round.knownCount,
    0,
  );

  const reviewCount = history.reduce(
    (total, round) => total + round.reviewCount,
    0,
  );

  const totalCards = knownCount + reviewCount;

  const successRate =
    totalCards > 0 ? Math.round((knownCount / totalCards) * 100) : 0;

  return {
    completedRounds: history.length,
    knownCount,
    reviewCount,
    totalCards,
    successRate,
  };
}
