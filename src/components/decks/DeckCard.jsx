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
      className="flex flex-wrap items-start gap-3
        rounded-xl border border-solid
        border-app-border p-4"
    >
      <div className="min-w-0 flex-1">
        <h3
          className="wrap-break-word text-lg
          font-semibold text-app-text"
        >
          {card.word}
        </h3>

        <p className="mt-1 text-xs text-app-muted">
          {t(`languages.${card.language}`)}
        </p>

        <p className="mt-3 wrap-break-word text-app-text">{card.meaning}</p>

        {card.source?.url && (
          <a
            href={card.source.url}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-xs
              text-brand hover:underline"
          >
            {t("dictionary.source")}: {card.source.label}
            {card.source.license ? ` · ${card.source.license}` : ""}
          </a>
        )}
      </div>

      <div className="flex items-start gap-2">
        <PronunciationButton word={card.word} language={card.language} />

        <Link
          to={`/decks/${deckId}/cards/${card.id}/edit`}
          title={t("cards.edit")}
          aria-label={t("cards.edit")}
          className="inline-flex size-11 items-center
            justify-center rounded-xl bg-app-bg
            text-app-muted hover:bg-brand/10
            hover:text-brand"
        >
          <Pencil size={18} />
        </Link>

        <button
          type="button"
          onClick={handleDelete}
          title={t("cards.delete")}
          aria-label={t("cards.delete")}
          className="inline-flex size-11 items-center
            justify-center rounded-xl border-0
            bg-rose-500/10 text-rose-600
            hover:bg-rose-500/20"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </article>
  );
}

export default DeckCard;
