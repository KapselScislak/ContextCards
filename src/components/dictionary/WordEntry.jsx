import { useTranslation } from "react-i18next";
import WordDefinition from "./WordDefinition";
import WordRelations from "./WordRelations";

function WordEntry({ entry, word, source }) {
  const { t } = useTranslation();

  const pronunciations = [
    ...new Set(
      (entry.pronunciations ?? [])
        .filter((item) => item.type === "ipa")
        .map((item) => item.text)
        .filter(Boolean),
    ),
  ];

  return (
    <section
      className="flex min-w-0 flex-col gap-5 rounded-xl
        border border-solid border-app-border p-3 sm:p-5"
    >
      <header className="flex flex-col items-start gap-3">
        <h3
          className="w-fit rounded-lg bg-brand/10
            px-3 py-1.5 text-sm font-semibold text-brand"
        >
          {t(`partsOfSpeech.${entry.partOfSpeech}`, {
            defaultValue: entry.partOfSpeech,
          })}
        </h3>

        {pronunciations.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {pronunciations.map((pronunciation) => (
              <span
                key={pronunciation}
                className="max-w-full rounded-md bg-app-bg
                  px-2.5 py-1 font-mono text-sm
                  wrap-break-words text-app-muted"
              >
                {pronunciation}
              </span>
            ))}
          </div>
        )}
      </header>

      <ol
        className="m-0 flex list-decimal flex-col
          gap-5 pl-5 sm:pl-6"
      >
        {entry.senses.map((sense, senseIndex) => (
          <WordDefinition
            key={senseIndex}
            sense={sense}
            language={entry.language.code}
            word={word}
            source={source}
          />
        ))}
      </ol>

      <WordRelations synonyms={entry.synonyms} antonyms={entry.antonyms} />
    </section>
  );
}

export default WordEntry;
