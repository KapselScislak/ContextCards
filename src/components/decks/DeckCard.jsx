import { Link } from "react-router";
import { Pencil, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useDecks } from "../../context/DecksContext";
import PronunciationButton from "../PronunciationButton";

function DeckCard({ card, deckId }) {
  const { t } = useTranslation();
  const { deleteCard } = useDecks();

  function handleDelete() {
    if (window.confirm(t("cards.confirmDelete"))) {
      deleteCard(deckId, card.id);
    }
  }

  return (
    <article
      className="flex min-w-0 flex-col gap-4
        rounded-xl border border-solid border-app-border
        bg-app-bg p-4 transition-colors
        hover:border-brand/40"
    >
      <div className="flex min-w-0 flex-col items-start gap-2">
        <span
          className="rounded-md bg-brand/10
            px-2.5 py-1 text-xs font-medium text-brand"
        >
          {t(`languages.${card.language}`)}
        </span>

        <h3
          lang={card.language}
          className="max-w-full wrap-break-words
            text-xl font-semibold text-app-text"
        >
          {card.word}
        </h3>
      </div>

      <p className="wrap-break-words leading-relaxed text-app-muted">
        {card.meaning}
      </p>

      {card.source?.url && (
        <a
          href={card.source.url}
          target="_blank"
          rel="noreferrer"
          className="w-fit max-w-full wrap-break-words
            text-xs text-brand hover:underline"
        >
          {t("dictionary.source")}: {card.source.label}
          {card.source.license ? ` · ${card.source.license}` : ""}
        </a>
      )}

      <div
        className="mt-auto flex flex-wrap items-center
          gap-2 border-0 border-t border-solid
          border-app-border pt-3"
      >
        <PronunciationButton word={card.word} language={card.language} />

        <div className="ml-auto flex items-center gap-2">
          <Link
            to={`/decks/${deckId}/cards/${card.id}/edit`}
            title={t("cards.edit")}
            aria-label={`${t("cards.edit")}: ${card.word}`}
            className="inline-flex size-11 shrink-0
              items-center justify-center rounded-xl
              bg-app-surface text-app-muted
              transition-colors hover:bg-brand/10
              hover:text-brand"
          >
            <Pencil size={18} />
          </Link>

          <button
            type="button"
            onClick={handleDelete}
            title={t("cards.delete")}
            aria-label={`${t("cards.delete")}: ${card.word}`}
            className="inline-flex size-11 shrink-0
              items-center justify-center rounded-xl
              border-0 bg-red-500/10 text-red-600
              transition-colors hover:bg-red-500/20"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default DeckCard;
