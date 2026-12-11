import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Languages, LoaderCircle } from "lucide-react";
import { translateText } from "../services/translationApi";

function TranslatableText({ text, from, to, showOriginal = true }) {
  const { t } = useTranslation();

  const [translation, setTranslation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  async function handleTranslate() {
    if (isLoading) return;

    if (translation) {
      setIsVisible((previous) => !previous);
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const data = await translateText(text, from, to);

      setTranslation(data);
      setIsVisible(true);
    } catch (error) {
      if (error.message?.startsWith("errors.")) {
        setError(error.message);
      } else {
        setError("errors.translation");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex min-w-0 flex-col items-start gap-2">
      {showOriginal && (
        <p className="max-w-full wrap-break-words" lang={from}>
          {text}
        </p>
      )}

      {from !== to && (
        <button
          type="button"
          onClick={handleTranslate}
          disabled={isLoading}
          aria-expanded={isVisible}
          aria-busy={isLoading}
          className="inline-flex min-h-9 max-w-full
            items-center gap-2 rounded-lg
            border border-solid border-app-border
            bg-app-surface px-3 py-1.5 text-xs font-medium
            text-brand transition-colors hover:bg-brand/5
            disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? (
            <LoaderCircle
              size={14}
              aria-hidden="true"
              className="shrink-0 animate-spin
                motion-reduce:animate-none"
            />
          ) : (
            <Languages size={14} className="shrink-0" aria-hidden="true" />
          )}

          {isLoading
            ? t("vocabulary.translating")
            : isVisible
              ? t("vocabulary.hideTranslation")
              : t("vocabulary.translate")}
        </button>
      )}

      {isVisible && translation && (
        <div
          className="w-full min-w-0 rounded-lg
            border-0 border-l-2 border-solid
            border-brand bg-brand/5 p-3"
        >
          <span className="text-xs font-semibold text-app-muted">
            {t("vocabulary.machineTranslation")} · DeepL
          </span>

          <p lang={to} className="mt-1 text-sm wrap-break-words text-app-text">
            {translation}
          </p>
        </div>
      )}

      {error && (
        <p className="text-xs text-red-600" role="alert">
          {t(error)}
        </p>
      )}
    </div>
  );
}

export default TranslatableText;
