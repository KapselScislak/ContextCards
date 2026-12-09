// Grupa definicji nalezących do danej części mowy

import { useTranslation } from "react-i18next";
import WordDefinition from "./WordDefinition";
import WordRelations from "./WordRelations";

function WordEntry({ entry, word, source }) {
  const { t } = useTranslation();
  console.log("Wymowa z API:", entry.pronunciations);

  const pronunciations = [
    ...new Set(
      (entry.pronunciations ?? [])
        .filter((item) => item.type === "ipa")
        .map((item) => item.text)
        .filter(Boolean),
    ),
  ];

  return (
    <div className="flex flex-col gap-4">
      <header className="flex flex-wrap items-center gap-3">
        <h3
          className="w-fit rounded-lg bg-brand/10
            px-3 py-1.5 text-sm font-semibold text-brand"
        >
          {t(`partsOfSpeech.${entry.partOfSpeech}`, {
            defaultValue: entry.partOfSpeech,
          })}
        </h3>

        {pronunciations.length > 0 && (
          <span className="text-sm text-app-muted">
            {pronunciations.join(" · ")}
          </span>
        )}
      </header>

      <ol className="m-0 flex list-decimal flex-col gap-4 pl-6">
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
    </div>
  );
}

export default WordEntry;
