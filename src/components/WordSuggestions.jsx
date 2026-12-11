// Lista podpowiedzi słów
import { useTranslation } from "react-i18next";
import { Search } from "lucide-react";
function WordSuggestions({ suggestions, onSelect }) {
  const { t } = useTranslation();

  return (
    <ul
      className="absolute top-full left-0 right-0 z-20 mt-2 m-0
        list-none rounded-xl border border-solid border-app-border
        bg-app-surface p-1.5 shadow-lg max-h-80 overflow-y-auto"
      aria-label={t("vocabulary.suggestions")}
    >
      {suggestions.map((word) => (
        <li key={word}>
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-lg
              border-0 bg-transparent px-3.5 py-3 text-left
              text-sm text-app-text transition-colors
              hover:bg-app-bg hover:text-brand
              focus-visible:bg-app-bg focus-visible:text-brand"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => onSelect(word)}
          >
            <Search size={16} className="shrink-0 text-app-muted" />
            <span>{word}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
export default WordSuggestions;
