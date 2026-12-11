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
    <article className="deck-word-card">
      <header className="deck-word-header">
        <span className="collection-level">
          {t(`languages.${card.language}`)}
        </span>
        <h3 lang={card.language}>{card.word}</h3>
      </header>

      <p className="deck-word-meaning">{card.meaning}</p>

      {card.source?.url && (
        <a
          href={card.source.url}
          target="_blank"
          rel="noreferrer"
          className="deck-word-source"
        >
          {t("vocabulary.source")}: {card.source.label}
          {card.source.license ? ` · ${card.source.license}` : ""}
        </a>
      )}

      <footer className="deck-word-footer">
        <PronunciationButton word={card.word} language={card.language} />
        <div className="deck-icon-actions">
          <Link
            to={`/decks/${deckId}/cards/${card.id}/edit`}
            title={t("cards.edit")}
            aria-label={`${t("cards.edit")}: ${card.word}`}
            className="deck-icon-button"
          >
            <Pencil size={18} />
          </Link>
          <button
            type="button"
            onClick={handleDelete}
            title={t("cards.delete")}
            aria-label={`${t("cards.delete")}: ${card.word}`}
            className="deck-icon-button deck-danger-button"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </footer>
    </article>
  );
}

export default DeckCard;
