// Elementy odpowiedzialne za wynik wyszukiwania

import { useTranslation } from "react-i18next";
import WordEntry from "./WordEntry";
import PronunciationButton from "../PronunciationButton";
import FavoriteButton from "../FavoriteButton";

function DictionaryResult({ result }) {
  const { t } = useTranslation();

  return (
    <section
      className="flex flex-col gap-6 rounded-2xl
        border border-solid border-app-border
        bg-app-surface p-4 shadow-sm sm:p-8"
    >
      <header className="flex flex-col gap-2">
        <span
          className="text-xs font-semibold uppercase
            tracking-widest text-brand"
        >
          {t("dictionary.results")}
        </span>

        <div className="flex flex-wrap items-center gap-4">
          <h2 className="text-4xl font-bold wrap-break-words text-app-text">
            {result.word}
          </h2>

          <PronunciationButton
            word={result.word}
            language={result.entries[0].language.code}
          />

          <div className="ml-auto">
            <FavoriteButton
              word={result.word}
              language={result.entries[0].language.code}
            />
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-6">
        {result.entries.map((entry, index) => (
          <WordEntry
            key={index}
            entry={entry}
            word={result.word}
            source={{
              label: "Wiktionary",
              url: result.source?.url,
              license: result.source?.license?.name,
            }}
          />
        ))}
      </div>

      <footer
        className="flex flex-wrap items-center gap-x-2 gap-y-1
          border-0 border-t border-solid border-app-border
          pt-5 text-xs text-app-muted"
      >
        <span>{t("dictionary.source")}:</span>

        <a
          href="https://freedictionaryapi.com/"
          target="_blank"
          rel="noreferrer"
          className="text-brand hover:underline"
        >
          FreeDictionaryAPI.com
        </a>

        {result.source?.url && (
          <>
            <span aria-hidden="true">·</span>

            <a
              href={result.source.url}
              target="_blank"
              rel="noreferrer"
              className="text-brand hover:underline"
            >
              Wiktionary
            </a>
          </>
        )}

        {result.source?.license?.url && (
          <>
            <span aria-hidden="true">·</span>

            <a
              href={result.source.license.url}
              target="_blank"
              rel="noreferrer"
              className="text-brand hover:underline"
            >
              {result.source.license.name}
            </a>
          </>
        )}
      </footer>
    </section>
  );
}

export default DictionaryResult;
