import { useTranslation } from "react-i18next";
import WordEntry from "./WordEntry";
import PronunciationButton from "../PronunciationButton";
import FavoriteButton from "../FavoriteButton";

function DictionaryResult({ result }) {
  const { t } = useTranslation();

  const language = result.entries[0].language.code;

  const source = {
    label: "Wiktionary",
    url: result.source?.url,
    license: result.source?.license?.name,
  };

  return (
    <section
      className="flex min-w-0 flex-col gap-6 rounded-2xl
        border border-solid border-app-border
        bg-app-surface p-4 shadow-sm sm:p-8"
    >
      <header
        className="flex flex-col gap-3 border-0
          border-b border-solid border-app-border pb-6"
      >
        <span
          className="text-xs font-semibold uppercase
            tracking-widest text-brand"
        >
          {t("dictionary.results")}
        </span>

        <div className="flex flex-wrap items-center gap-3">
          <h2
            className="min-w-0 text-3xl font-bold
              wrap-break-words text-app-text sm:text-4xl"
          >
            {result.word}
          </h2>

          <div className="flex shrink-0 items-center gap-2">
            <PronunciationButton word={result.word} language={language} />

            <FavoriteButton word={result.word} language={language} />
          </div>
        </div>

        <span className="text-sm text-app-muted">
          {t(`languages.${language}`)}
        </span>
      </header>

      <div className="flex min-w-0 flex-col gap-6">
        {result.entries.map((entry, index) => (
          <WordEntry
            key={index}
            entry={entry}
            word={result.word}
            source={source}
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
