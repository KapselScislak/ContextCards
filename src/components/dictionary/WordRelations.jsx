// Wyświetlanie synonimów i antonimów

import { useTranslation } from "react-i18next";

function WordRelations({ synonyms = [], antonyms = [] }) {
  const { t } = useTranslation();

  const uniqueSynonyms = [...new Set(synonyms)];
  const uniqueAntonyms = [...new Set(antonyms)];

  if (!uniqueSynonyms.length && !uniqueAntonyms.length) {
    return null;
  }

  return (
    <div className="flex flex-col gap-3">
      {uniqueSynonyms.length > 0 && (
        <div className="flex flex-col gap-2">
          <h4
            className="m-0 text-xs font-semibold uppercase
            tracking-wide text-app-muted"
          >
            {t("dictionary.synonyms")}
          </h4>

          <div className="flex flex-wrap gap-2">
            {uniqueSynonyms.map((word) => (
              <span
                key={word}
                className="rounded-lg bg-emerald-500/10
                  px-3 py-1.5 text-sm text-emerald-700"
              >
                {word}
              </span>
            ))}
          </div>
        </div>
      )}

      {uniqueAntonyms.length > 0 && (
        <div className="flex flex-col gap-2">
          <h4
            className="m-0 text-xs font-semibold uppercase
            tracking-wide text-app-muted"
          >
            {t("dictionary.antonyms")}
          </h4>

          <div className="flex flex-wrap gap-2">
            {uniqueAntonyms.map((word) => (
              <span
                key={word}
                className="rounded-lg bg-red-500/10
                  px-3 py-1.5 text-sm text-red-700"
              >
                {word}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default WordRelations;
