import { useState } from "react";
import { Layers, Pencil, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useDecks } from "../../context/DecksContext";
import CreateCardLink from "../CreateCardLink";
import DeckCard from "./DeckCard";
import "../../styles/collections.css";
import "../../styles/deck-editor.css";

function DeckSection({ deck }) {
  const { t } = useTranslation();
  const { renameDeck, deleteDeck } = useDecks();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");

  const deckName = deck.name?.trim() || t("cards.defaultDeck");

  function handleStartEditing() {
    setName(deckName);
    setIsEditing(true);
  }

  function handleRename(event) {
    event.preventDefault();

    if (!name.trim()) return;

    renameDeck(deck.id, name);
    setIsEditing(false);
  }

  function handleDelete() {
    if (window.confirm(t("decks.confirmDelete", { name: deckName }))) {
      deleteDeck(deck.id);
    }
  }

  return (
    <section className="collection-panel deck-section">
      <header className="deck-section-header">
        <div className="deck-section-icon" aria-hidden="true">
          <Layers size={24} />
        </div>

        <div className="deck-section-title">
          <h2>{deckName}</h2>
          <p>{t("cards.count")}: {deck.cards.length}</p>
        </div>

        <div className="deck-icon-actions">
          <button
            type="button"
            onClick={handleStartEditing}
            title={t("decks.rename")}
            aria-label={`${t("decks.rename")}: ${deckName}`}
            aria-expanded={isEditing}
            className="deck-icon-button"
          >
            <Pencil size={18} />
          </button>
          <button
            type="button"
            onClick={handleDelete}
            title={t("decks.delete")}
            aria-label={`${t("decks.delete")}: ${deckName}`}
            className="deck-icon-button deck-danger-button"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </header>

      {isEditing && (
        <form onSubmit={handleRename} className="deck-rename-form">
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-label={t("decks.name")}
            maxLength={60}
            required
            className="collection-input"
          />
          <div className="collection-actions">
            <button type="submit" disabled={!name.trim()} className="primary-button">
              {t("decks.save")}
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="collection-secondary-button"
            >
              {t("cards.cancel")}
            </button>
          </div>
        </form>
      )}

      {deck.cards.length === 0 ? (
        <div className="deck-empty-cards">
          <Layers size={32} aria-hidden="true" />
          <p>{t("cards.empty")}</p>
        </div>
      ) : (
        <div className="collection-grid deck-cards-grid">
          {deck.cards.map((card) => (
            <DeckCard key={card.id} card={card} deckId={deck.id} />
          ))}
        </div>
      )}

      <div className="collection-actions">
        <CreateCardLink deckId={deck.id} />
      </div>
    </section>
  );
}

export default DeckSection;
