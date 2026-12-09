import Papa from "papaparse";

export const LEVELS = ["basic", "intermediate", "advanced"];

export const TYPES = ["all", "word", "phrasal", "collocation", "idiom"];

const LEVEL_GROUPS = {
  basic: ["A0", "A1", "A2"],
  intermediate: ["B1", "B2"],
  advanced: ["C1", "C2"],
};

const EXPRESSION_FILES = {
  phrasal: {
    file: "phrasal-verbs",
    field: "phrasal_verb",
  },
  collocation: {
    file: "collocations",
    field: "collocation",
  },
  idiom: {
    file: "idioms",
    field: "idiom",
  },
};

const BASE_URL = `${import.meta.env.BASE_URL}vocabulary/`;

const STORAGE_KEY = "contextcards-daily-word-history";

async function loadFile(file, signal) {
  const response = await fetch(`${BASE_URL}${file}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Could not load ${file}`);
  }

  return response;
}

async function loadWords(language, signal) {
  const response = await loadFile(`${language}.csv`, signal);

  const csv = await response.text();

  const { data } = Papa.parse(csv, {
    header: true,
    skipEmptyLines: "greedy",
    comments: "#",
    transformHeader: (header) => header.trim().toLowerCase(),
  });

  const words = data
    .map((row) => ({
      word: (row.word ?? row.lemma ?? row.headword ?? "").trim(),
      level: (
        row.level ??
        row.cefr ??
        row.band ??
        row.cefr_level ??
        row.cefr_band ??
        ""
      )
        .trim()
        .toUpperCase(),
      type: "word",
      language,
      source: "https://lingvoberry.com/wordlists",
    }))
    .filter((item) => item.word && item.level);

  if (words.length === 0) {
    throw new Error(`Invalid vocabulary CSV: ${language}`);
  }

  return words;
}

async function loadExpressions(type, signal) {
  const { file, field } = EXPRESSION_FILES[type];

  const response = await loadFile(`${file}.json`, signal);

  const dataset = await response.json();

  return dataset.data
    .map((row) => ({
      word: row[field]?.trim(),
      level: row.level?.trim().toUpperCase(),
      definition: row.meaning,
      example: row.example,
      type,
      language: "en",
      source: `https://englishcue.app/datasets/english-${file}`,
    }))
    .filter((item) => item.word && item.level && item.definition);
}

export async function loadVocabulary(language, level, type, signal) {
  let vocabulary;

  if (language !== "en" || type === "word") {
    vocabulary = await loadWords(language, signal);
  } else if (type === "all") {
    const groups = await Promise.all([
      loadWords(language, signal),
      loadExpressions("phrasal", signal),
      loadExpressions("collocation", signal),
      loadExpressions("idiom", signal),
    ]);

    vocabulary = groups.flat();
  } else {
    vocabulary = await loadExpressions(type, signal);
  }

  return vocabulary.filter((item) => LEVEL_GROUPS[level].includes(item.level));
}

function loadHistory() {
  try {
    return (
      JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
        seen: [],
        current: {},
      }
    );
  } catch {
    return {
      seen: [],
      current: {},
    };
  }
}

function saveHistory(history) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

function getWordId(item) {
  return `${item.language}:${item.word}`;
}

export function selectDailyWord(
  vocabulary,
  language,
  level,
  type,
  skip = false,
) {
  const history = loadHistory();

  const today = new Date().toDateString();

  const key = `${language}:${level}:${type}`;

  const current = history.current[key];

  if (!skip && current?.date === today) {
    if (current.id === null) return null;

    const savedWord = vocabulary.find((item) => getWordId(item) === current.id);

    if (savedWord) return savedWord;
  }

  const seenWords = new Set(history.seen);

  const availableWords = vocabulary.filter(
    (item) => !seenWords.has(getWordId(item)),
  );

  if (availableWords.length === 0) {
    history.current[key] = {
      date: today,
      id: null,
    };

    saveHistory(history);

    return null;
  }

  const availableTypes = [...new Set(availableWords.map((item) => item.type))];

  const selectedType =
    availableTypes[Math.floor(Math.random() * availableTypes.length)];

  const candidates = availableWords.filter(
    (item) => item.type === selectedType,
  );

  const selectedWord =
    candidates[Math.floor(Math.random() * candidates.length)];

  const id = getWordId(selectedWord);

  history.seen.push(id);

  history.current[key] = {
    date: today,
    id,
  };

  saveHistory(history);

  return selectedWord;
}
