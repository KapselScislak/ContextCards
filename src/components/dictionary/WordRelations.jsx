import { useTranslation } from "react-i18next";

function RelationGroup({ title, words, colorClass }) {
  if (words.length === 0) {
    return null;
  }

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <h4
        className="m-0 text-xs font-semibold uppercase
          tracking-wide text-app-muted"
      >
        {title}
      </h4>

      <div className="flex flex-wrap gap-2">
        {words.map((word) => (
          <span
            key={word}
            className={`max-w-full rounded-md
              px-2.5 py-1 text-sm font-medium
              wrap-break-words ${colorClass}`}
          >
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}

function WordRelations({ synonyms = [], antonyms = [] }) {
  const { t } = useTranslation();

  const uniqueSynonyms = [...new Set((synonyms ?? []).filter(Boolean))];

  const uniqueAntonyms = [...new Set((antonyms ?? []).filter(Boolean))];

  if (!uniqueSynonyms.length && !uniqueAntonyms.length) {
    return null;
  }

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <RelationGroup
        title={t("dictionary.synonyms")}
        words={uniqueSynonyms}
        colorClass="bg-emerald-500/10 text-emerald-700"
      />

      <RelationGroup
        title={t("dictionary.antonyms")}
        words={uniqueAntonyms}
        colorClass="bg-red-500/10 text-red-700"
      />
    </div>
  );
}

export default WordRelations;
