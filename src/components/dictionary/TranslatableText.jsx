// Tekst płumaczony wykorzystywany do definicji i przykładowych zdań

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Languages, LoaderCircle } from "lucide-react";
import { translateText } from "../../services/translationApi";

function TranslatableText({ text, from, to }) {
  const { t } = useTranslation();

  const [translation, setTranslation] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  async function handleTranslate() {
    if (isLoading) return;

    if (translation) {
      setIsVisible(!isVisible);
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const data = await translateText(text, from, to);

      setTranslation(data);
      setIsVisible(true);
    } catch (error) {
      if (error.message.startsWith("errors.")) {
        setError(error.message);
      } else {
        setError("errors.translation");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <p>{text}</p>

      {from !== to && (
        <button
          type="button"
          onClick={handleTranslate}
          disabled={isLoading}
          className="inline-flex items-center gap-2 rounded-lg
            border border-solid border-app-border
            bg-app-surface px-3 py-1.5 text-xs font-medium
            text-brand transition-colors hover:bg-app-bg
            disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? (
            <LoaderCircle
              size={14}
              className="animate-spin motion-reduce:animate-none"
            />
          ) : (
            <Languages size={14} />
          )}

          {isLoading
            ? t("dictionary.translating")
            : isVisible
              ? t("dictionary.hideTranslation")
              : t("dictionary.translate")}
        </button>
      )}

      {isVisible && translation && (
        <div
          className="w-full rounded-lg border-0 border-l-2
            border-solid border-brand bg-brand/5 p-3"
        >
          <span className="text-xs font-medium text-app-muted">
            {t("dictionary.machineTranslation")}
          </span>

          <p className="mt-1 text-sm text-app-text">{translation}</p>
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
