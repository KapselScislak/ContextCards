import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { LoaderCircle } from "lucide-react";

import { searchWord } from "../../services/dictionaryApi";

import TranslatableText from "../TranslatableText";
import WordTranslation from "../WordTranslation";
import CreateCardLink from "../CreateCardLink";
import FavoriteButton from "../FavoriteButton";
import PronunciationButton from "../PronunciationButton";

function findDefinition(senses) {
  for (const sense of senses) {
    const nestedSense = findDefinition(sense.subsenses ?? []);

    if (nestedSense) {
      return nestedSense;
    }

    if (sense.definition?.trim()) {
      return sense;
    }
  }

  return null;
}

function DailyWordDetails({ item }) {
  const { t, i18n } = useTranslation();

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const targetLanguage = i18n.resolvedLanguage || "pl";

  const { word, language, definition } = item;

  useEffect(() => {
    if (definition) return;

    let active = true;

    async function loadDefinition() {
      try {
        const data = await searchWord(word, language);

        if (active) {
          setResult(data);
        }
      } catch {
        if (active) {
          setError("dailyWord.definitionError");
        }
      }
    }

    loadDefinition();

    return () => {
      active = false;
    };
  }, [word, language, definition]);

  const isLoading = !definition && !result && !error;

  const entries = result?.entries ?? [];

  const entry =
    entries.find((item) => findDefinition(item.senses ?? [])) ?? entries[0];

  const sense = findDefinition(entry?.senses ?? []);

  const displayedDefinition = definition || sense?.definition || "";

  const phonetic =
    entries
      .flatMap((entry) => entry.pronunciations ?? [])
      .find(
        (pronunciation) =>
          pronunciation.type === "ipa" && pronunciation.text?.trim(),
      )?.text || "";

  const example =
    item.example ||
    sense?.examples?.find(
      (example) => typeof example === "string" && example.trim(),
    );

  const translatedMeaning =
    language !== targetLanguage
      ? sense?.translations?.find(
          (translation) =>
            translation.language?.code === targetLanguage &&
            translation.word?.trim(),
        )?.word || ""
      : "";

  const meaning = translatedMeaning || displayedDefinition;

  const meaningLanguage = translatedMeaning ? targetLanguage : "en";

  const source = result
    ? {
        label: "Wiktionary",
        url: result.source?.url,
        license: result.source?.license?.name,
        licenseUrl: result.source?.license?.url,
      }
    : definition
      ? {
          label: item.type === "word" ? "LingvoBerry" : "EnglishCue",
          url: item.source,
          license: item.type === "word" ? "CC BY-SA 4.0" : "CC BY 4.0",
        }
      : null;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <h3
          className="min-w-0 text-3xl font-bold
            wrap-break-words text-app-text"
        >
          {word}
        </h3>

        <PronunciationButton word={word} language={language} />

        <div className="ml-auto">
          <FavoriteButton
            word={word}
            language={language}
            disabled={isLoading}
            details={{
              meaning,
              meaningLanguage,
              phonetic,
              source,
            }}
          />
        </div>
      </div>

      {phonetic && <p className="text-sm text-app-muted">{phonetic}</p>}

      <WordTranslation word={word} language={language} />

      {isLoading ? (
        <div
          className="flex items-center gap-3
            py-4 text-sm text-app-muted"
          role="status"
        >
          <LoaderCircle
            size={20}
            className="animate-spin text-brand
              motion-reduce:animate-none"
          />

          {t("vocabulary.loading")}
        </div>
      ) : error ? (
        <p className="text-sm text-red-600" role="alert">
          {t(error)}
        </p>
      ) : displayedDefinition ? (
        <TranslatableText
          key={`definition:${targetLanguage}`}
          text={displayedDefinition}
          from="en"
          to={targetLanguage}
        />
      ) : (
        <p className="text-sm text-app-muted">{t("dailyWord.noDefinition")}</p>
      )}

      {example && (
        <div className="rounded-xl bg-app-bg p-4">
          <h4
            className="mt-0 mb-2 text-xs font-semibold
              uppercase tracking-wide text-app-muted"
          >
            {t("vocabulary.examples")}
          </h4>

          <TranslatableText
            key={`example:${targetLanguage}`}
            text={example}
            from={language}
            to={targetLanguage}
          />
        </div>
      )}

      <CreateCardLink
        word={word}
        language={language}
        meaning={meaningLanguage === targetLanguage ? meaning : ""}
        source={source}
      />

      <div
        className="flex flex-wrap gap-2
          text-xs text-app-muted"
      >
        <span>{t("vocabulary.source")}:</span>

        <a
          href={item.source}
          target="_blank"
          rel="noreferrer"
          className="text-brand hover:underline"
        >
          {item.type === "word"
            ? "LingvoBerry (CC BY-SA 4.0)"
            : "EnglishCue (CC BY 4.0)"}
        </a>

        {result && (
          <a
            href="https://freedictionaryapi.com/"
            target="_blank"
            rel="noreferrer"
            className="text-brand hover:underline"
          >
            FreeDictionaryAPI.com
          </a>
        )}

        {result?.source?.url && (
          <a
            href={result.source.url}
            target="_blank"
            rel="noreferrer"
            className="text-brand hover:underline"
          >
            Wiktionary
          </a>
        )}

        {result?.source?.license?.url && (
          <a
            href={result.source.license.url}
            target="_blank"
            rel="noreferrer"
            className="text-brand hover:underline"
          >
            {result.source.license.name}
          </a>
        )}
      </div>
    </div>
  );
}

export default DailyWordDetails;
