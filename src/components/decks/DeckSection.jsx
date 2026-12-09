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
    <section
      className="flex min-w-0 flex-col gap-5 rounded-2xl
        border border-solid border-app-border
        bg-app-surface p-4 shadow-sm sm:p-6"
    >
      <header
        className="flex flex-wrap items-center gap-3
          border-0 border-b border-solid
          border-app-border pb-5"
      >
        <div
          className="flex size-12 shrink-0 items-center
            justify-center rounded-xl bg-brand/10 text-brand"
        >
          <Layers size={24} />
        </div>

        <div className="min-w-0 flex-1">
          <h2
            className="wrap-break-words text-xl
              font-semibold text-app-text"
          >
            {deckName}
          </h2>

          <p className="mt-1 text-sm text-app-muted">
            {t("cards.count")}: {deck.cards.length}
          </p>
        </div>

        <div className="ml-auto flex shrink-0 gap-2">
          <button
            type="button"
            onClick={handleStartEditing}
            title={t("decks.rename")}
            aria-label={`${t("decks.rename")}: ${deckName}`}
            aria-expanded={isEditing}
            className="inline-flex size-11 items-center
              justify-center rounded-xl border-0
              bg-app-bg text-app-muted transition-colors
              hover:bg-brand/10 hover:text-brand"
          >
            <Pencil size={18} />
          </button>

          <button
            type="button"
            onClick={handleDelete}
            title={t("decks.delete")}
            aria-label={`${t("decks.delete")}: ${deckName}`}
            className="inline-flex size-11 items-center
              justify-center rounded-xl border-0
              bg-red-500/10 text-red-600
              transition-colors hover:bg-red-500/20"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </header>

      {isEditing && (
        <form
          onSubmit={handleRename}
          className="flex flex-col gap-3 rounded-xl
            bg-app-bg p-4 sm:flex-row sm:items-center"
        >
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-label={t("decks.name")}
            maxLength={60}
            required
            className="min-h-11 w-full min-w-0 flex-1
              rounded-lg border border-solid border-app-border
              bg-app-surface px-3 py-2 text-app-text
              focus:border-brand focus:outline-none"
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              disabled={!name.trim()}
              className="min-h-11 rounded-lg border-0
                bg-brand px-4 py-2 text-sm text-white
                hover:bg-brand-hover disabled:opacity-50"
            >
              {t("decks.save")}
            </button>

            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="min-h-11 rounded-lg border
                border-solid border-app-border bg-app-surface
                px-4 py-2 text-sm text-app-muted"
            >
              {t("cards.cancel")}
            </button>
          </div>
        </form>
      )}

      {deck.cards.length === 0 ? (
        <div
          className="flex flex-col items-center gap-3
            rounded-xl border border-dashed
            border-app-border bg-app-bg p-8 text-center"
        >
          <Layers size={32} className="text-app-muted" />

          <p className="text-sm text-app-muted">{t("cards.empty")}</p>
        </div>
      ) : (
        <div className="grid min-w-0 grid-cols-1 gap-3 xl:grid-cols-2">
          {deck.cards.map((card) => (
            <DeckCard key={card.id} card={card} deckId={deck.id} />
          ))}
        </div>
      )}

      <div className="flex flex-wrap">
        <CreateCardLink deckId={deck.id} />
      </div>
    </section>
  );
}

export default DeckSection;
