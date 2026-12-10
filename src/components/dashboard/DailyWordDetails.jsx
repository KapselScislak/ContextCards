import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { LoaderCircle } from "lucide-react";
import { getTargetLanguage } from "../../services/meaningSuggestionsApi";
import { searchWord } from "../../services/dictionaryApi";
import TranslatableText from "../dictionary/TranslatableText";
import CreateCardLink from "../CreateCardLink";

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

  const targetLanguage = getTargetLanguage(
    item.language,
    i18n.resolvedLanguage || "pl",
  );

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

  if (error) {
    return (
      <p className="text-sm text-red-600" role="alert">
        {t(error)}
      </p>
    );
  }

  if (!definition && !result) {
    return (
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
        {t("dictionary.loading")}
      </div>
    );
  }

  const sense = result
    ? findDefinition(result.entries.flatMap((entry) => entry.senses ?? []))
    : null;

  const displayedDefinition = definition || sense?.definition;

  const example =
    item.example ||
    sense?.examples?.find(
      (example) => typeof example === "string" && example.trim(),
    );

  if (!displayedDefinition) {
    return (
      <p className="text-sm text-app-muted">{t("dailyWord.noDefinition")}</p>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <TranslatableText
        key={`definition:${targetLanguage}`}
        text={displayedDefinition}
        from="en"
        to={targetLanguage}
      />

      {example && (
        <div className="rounded-xl bg-app-bg p-4">
          <h4
            className="mt-0 mb-2 text-xs font-semibold
            uppercase tracking-wide text-app-muted"
          >
            {t("dictionary.examples")}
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
        word={item.word}
        language={item.language}
        meaning=""
        source={
          result
            ? {
                label: "Wiktionary",
                url: result.source?.url,
                license: result.source?.license?.name,
              }
            : {
                label: "EnglishCue",
                url: item.source,
                license: "CC BY 4.0",
              }
        }
      />

      <div
        className="flex flex-wrap gap-2
        text-xs text-app-muted"
      >
        <span>{t("dictionary.source")}:</span>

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
