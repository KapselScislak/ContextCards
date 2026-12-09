// Pojedyncza definicja słowa

import { useTranslation } from "react-i18next";
import TranslatableText from "./TranslatableText";
import WordRelations from "./WordRelations";
import CreateCardLink from "../CreateCardLink";

function WordDefinition({ sense, language, word, source }) {
  const { t, i18n } = useTranslation();

  const targetLanguage = i18n.resolvedLanguage || "pl";

  const wordTranslations = [
    ...new Set(
      (sense.translations ?? [])
        .filter((item) => item.language.code === targetLanguage)
        .map((item) => item.word)
        .filter(Boolean),
    ),
  ];

  const examples = sense.examples ?? [];

  return (
    <li className="pl-1 leading-relaxed text-app-text">
      <div className="flex flex-col gap-3">
        <TranslatableText
          key={`definition:${targetLanguage}:${sense.definition}`}
          text={sense.definition}
          from="en"
          to={targetLanguage}
        />

        {wordTranslations.length > 0 && (
          <div
            className="rounded-lg bg-brand/5 px-3 py-2
              text-sm text-brand"
          >
            <span className="font-semibold">
              {t("dictionary.wordTranslation")}:
            </span>{" "}
            {wordTranslations.join(", ")}
          </div>
        )}

        <WordRelations synonyms={sense.synonyms} antonyms={sense.antonyms} />

        {examples.length > 0 && (
          <div
            className="flex flex-col gap-3 rounded-xl
              bg-app-bg p-4"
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
                className="text-sm italic text-app-muted"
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

        <CreateCardLink
          word={word}
          language={language}
          meaning={wordTranslations.join(", ")}
          source={source}
        />
      </div>
      {(sense.subsenses ?? []).length > 0 && (
        <ol
          className="mt-4 mb-0 flex list-[lower-alpha]
      flex-col gap-4 border-0 border-l-2
      border-solid border-app-border pl-6"
        >
          {sense.subsenses.map((subsense, index) => (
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
