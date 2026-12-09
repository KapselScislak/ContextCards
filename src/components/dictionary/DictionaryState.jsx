// 3 Stany słownika: ładowanie, błąd, brak wyników przed rozpoczęciem wyszukiwania

import { useTranslation } from "react-i18next";
import { BookOpen, LoaderCircle, AlertCircle } from "lucide-react";

function DictionaryState({ isLoading, error, hasResult }) {
  const { t } = useTranslation();

  if (isLoading) {
    return (
      <div
        className="flex min-h-64 flex-col items-center
          justify-center gap-4 py-10 text-app-muted"
        role="status"
      >
        <LoaderCircle
          size={32}
          className="animate-spin text-brand
            motion-reduce:animate-none"
        />

        <p>{t("dictionary.loading")}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="flex items-center gap-3 rounded-xl
          border border-solid border-red-200
          bg-red-50 p-4 text-red-700"
        role="alert"
      >
        <AlertCircle size={22} className="shrink-0" />
        <p>{t(error)}</p>
      </div>
    );
  }

  if (!hasResult) {
    return (
      <div
        className="flex min-h-64 flex-col items-center
          justify-center gap-3 px-6 py-12 text-center"
      >
        <div
          className="flex size-16 items-center justify-center
            rounded-2xl bg-brand/10 text-brand"
        >
          <BookOpen size={32} />
        </div>

        <h2 className="text-xl font-semibold text-app-text">
          {t("dictionary.emptyTitle")}
        </h2>

        <p className="max-w-md text-sm text-app-muted">
          {t("dictionary.emptyDescription")}
        </p>
      </div>
    );
  }

  return null;
}

export default DictionaryState;
