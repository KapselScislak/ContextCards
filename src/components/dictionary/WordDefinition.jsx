import { useTranslation } from "react-i18next";
import TranslatableText from "./TranslatableText";
import WordRelations from "./WordRelations";
import CreateCardLink from "../CreateCardLink";
import { getTargetLanguage } from "../../services/meaningSuggestionsApi";

function WordDefinition({ sense, language, word, source }) {
  const { t, i18n } = useTranslation();

  const targetLanguage = getTargetLanguage(
    language,
    i18n.resolvedLanguage || "pl",
  );

  const wordTranslations = [
    ...new Set(
      (sense.translations ?? [])
        .filter((item) => item.language.code === targetLanguage)
        .map((item) => item.word)
        .filter(Boolean),
    ),
  ];

  const examples = sense.examples ?? [];
  const subsenses = sense.subsenses ?? [];

  return (
    <li
      className="min-w-0 border-0 border-b border-solid
        border-app-border pb-5 pl-1 leading-relaxed
        wrap-break-words text-app-text
        last:border-b-0 last:pb-0
        marker:font-semibold marker:text-app-muted"
    >
      <div className="flex min-w-0 flex-col gap-4">
        <TranslatableText
          key={`definition:${targetLanguage}:${sense.definition}`}
          text={sense.definition}
          from="en"
          to={targetLanguage}
        />

        {wordTranslations.length > 0 && (
          <div
            className="rounded-lg border border-solid
              border-brand/20 bg-brand/5 px-3 py-2.5
              text-sm text-brand"
          >
            <span className="mb-1 block text-xs font-semibold">
              {t("dictionary.wordTranslation")}
            </span>

            <span className="font-medium">{wordTranslations.join(", ")}</span>
          </div>
        )}

        <WordRelations synonyms={sense.synonyms} antonyms={sense.antonyms} />

        {examples.length > 0 && (
          <div
            className="flex min-w-0 flex-col gap-4
              rounded-xl bg-app-bg p-3 sm:p-4"
          >
            <h4
              className="m-0 text-xs font-semibold uppercase
                tracking-wide text-app-muted"
            >
              {t("dictionary.examples")}
            </h4>

            {examples.map((example, index) => (
              <div
                key={`${index}:${language}:${targetLanguage}:${example}`}
                className="min-w-0 border-0 border-l-2
                  border-solid border-brand/40 pl-3
                  text-sm text-app-muted"
              >
                <TranslatableText
                  text={example}
                  from={language}
                  to={targetLanguage}
                />
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <CreateCardLink
            word={word}
            language={language}
            meaning={wordTranslations.join(", ")}
            source={source}
          />
        </div>
      </div>

      {subsenses.length > 0 && (
        <ol
          className="mt-5 mb-0 flex list-[lower-alpha]
            flex-col gap-4 border-0 border-l-2
            border-solid border-app-border pl-5 sm:pl-6"
        >
          {subsenses.map((subsense, index) => (
            <WordDefinition
              key={index}
              sense={subsense}
              language={language}
              word={word}
              source={source}
            />
          ))}
        </ol>
      )}
    </li>
  );
}

export default WordDefinition;
