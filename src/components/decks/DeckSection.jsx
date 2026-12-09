import { useState } from "react";
import { Layers, Pencil, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import { useDecks } from "../../context/DecksContext";
import CreateCardLink from "../CreateCardLink";
import DeckCard from "./DeckCard";

function DeckSection({ deck }) {
  const { t } = useTranslation();
  const { renameDeck, deleteDeck } = useDecks();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");

  const deckName = deck.name || t("cards.defaultDeck");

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
    <section
      className="flex flex-col gap-4 rounded-2xl
        border border-solid border-app-border
        bg-app-surface p-5 shadow-sm"
    >
      <header className="flex flex-wrap items-center gap-3">
        <div
          className="flex size-12 shrink-0 items-center
          justify-center rounded-xl bg-brand/10 text-brand"
        >
          <Layers size={24} />
        </div>

        <div className="min-w-0 flex-1">
          <h2
            className="wrap-break-word text-xl
            font-semibold text-app-text"
          >
            {deckName}
          </h2>

          <p className="text-sm text-app-muted">
            {t("cards.count")}: {deck.cards.length}
          </p>
        </div>

        <button
          type="button"
          onClick={handleStartEditing}
          title={t("decks.rename")}
          aria-label={t("decks.rename")}
          className="inline-flex size-11 items-center
            justify-center rounded-xl border-0
            bg-app-bg text-app-muted
            hover:bg-brand/10 hover:text-brand"
        >
          <Pencil size={18} />
        </button>

        <button
          type="button"
          onClick={handleDelete}
          title={t("decks.delete")}
          aria-label={t("decks.delete")}
          className="inline-flex size-11 items-center
            justify-center rounded-xl border-0
            bg-rose-500/10 text-rose-600
            hover:bg-rose-500/20"
        >
          <Trash2 size={18} />
        </button>
      </header>

      {isEditing && (
        <form onSubmit={handleRename} className="flex flex-wrap gap-2">
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-label={t("decks.name")}
            maxLength={60}
            required
            className="min-w-0 flex-1 rounded-lg
              border border-solid border-app-border
              bg-app-surface px-3 py-2 text-app-text
              focus:border-brand focus:outline-none"
          />

          <button
            type="submit"
            disabled={!name.trim()}
            className="rounded-lg border-0 bg-brand
              px-4 py-2 text-sm text-white
              hover:bg-brand-hover disabled:opacity-50"
          >
            {t("decks.save")}
          </button>

          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="rounded-lg border-0 bg-app-bg
              px-4 py-2 text-sm text-app-muted"
          >
            {t("cards.cancel")}
          </button>
        </form>
      )}

      {deck.cards.length === 0 && (
        <p
          className="py-6 text-center
          text-sm text-app-muted"
        >
          {t("cards.empty")}
        </p>
      )}

      {deck.cards.map((card) => (
        <DeckCard key={card.id} card={card} deckId={deck.id} />
      ))}

      <CreateCardLink deckId={deck.id} />
    </section>
  );
}

export default DeckSection;
