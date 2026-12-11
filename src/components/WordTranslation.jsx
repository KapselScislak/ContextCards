import { useTranslation } from "react-i18next";
import TranslatableText from "./TranslatableText";

export default function WordTranslation({ word, language }) {
  const { t, i18n } = useTranslation();

  const targetLanguage = i18n.resolvedLanguage || "pl";

  if (!word?.trim() || language === targetLanguage) {
    return null;
  }

  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-app-muted">
        {t("vocabulary.wordTranslation")}
      </p>

      <TranslatableText
        key={JSON.stringify([word, language, targetLanguage])}
        text={word}
        from={language}
        to={targetLanguage}
        showOriginal={false}
      />
    </div>
  );
}
