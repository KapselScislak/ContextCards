import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import {
  Coffee,
  GraduationCap,
  MessagesSquare,
  BookOpen,
  Plus,
  Check,
} from "lucide-react";

import { LIBRARY_DECKS } from "../data/libraryDecks";
import { useDecks } from "../context/DecksContext";
import PageHeader from "../components/PageHeader";

const CATEGORY_ICONS = {
  everyday: Coffee,
  advanced: GraduationCap,
  phrasal: MessagesSquare,
  collocation: BookOpen,
};

function Library() {
  const { t } = useTranslation();
  const { decks, createDeck } = useDecks();
  const navigate = useNavigate();

  function isImported(libraryDeck) {
    return decks.some(
      (deck) =>
        deck.libraryId === libraryDeck.id ||
        (!deck.libraryId &&
          deck.name === libraryDeck.name &&
          libraryDeck.cards.every((libraryCard) =>
            deck.cards.some((card) => card.word === libraryCard.word),
          )),
    );
  }

  function handleImport(deck) {
    if (isImported(deck)) return;

    const cards = deck.cards.map((card) => ({
      ...card,
      language: deck.language,
      source: null,
    }));

    createDeck(deck.name, cards, deck.id);

    navigate("/decks");
  }

  return (
    <>
      <PageHeader
        title={t("library.title")}
        description={t("library.description")}
      />

      <div
        className="grid grid-cols-1 gap-5
          sm:grid-cols-2 2xl:grid-cols-3"
      >
        {LIBRARY_DECKS.map((deck) => {
          const Icon = CATEGORY_ICONS[deck.category] || BookOpen;

          const imported = isImported(deck);

          return (
            <article
              key={deck.id}
              className="flex min-w-0 flex-col
                overflow-hidden rounded-2xl
                border border-solid border-app-border
                bg-app-surface shadow-sm transition-colors
                hover:border-brand/40"
            >
              <header
                className="flex items-start
                  justify-between gap-3 bg-brand/5 p-5"
              >
                <div
                  className="flex size-14 shrink-0
                    items-center justify-center
                    rounded-2xl bg-brand/10 text-brand"
                >
                  <Icon size={28} />
                </div>

                <span
                  className="rounded-lg bg-brand/10
                    px-3 py-1.5 text-xs font-semibold
                    text-brand"
                >
                  {deck.level}
                </span>
              </header>

              <div className="flex flex-1 flex-col gap-5 p-5">
                <div className="flex flex-col gap-2">
                  <h2
                    className="wrap-break-words text-xl
                      font-semibold text-app-text"
                  >
                    {deck.name}
                  </h2>

                  <div className="flex flex-wrap gap-2">
                    <span
                      className="rounded-md bg-app-bg
                        px-2.5 py-1 text-xs text-app-muted"
                    >
                      {t(`languages.${deck.language}`)}
                    </span>

                    <span
                      className="rounded-md bg-app-bg
                        px-2.5 py-1 text-xs text-app-muted"
                    >
                      {t("cards.count")}: {deck.cards.length}
                    </span>
                  </div>
                </div>

                <div
                  className="flex flex-wrap gap-2
                    rounded-xl bg-app-bg p-3"
                >
                  {deck.cards.slice(0, 3).map((card) => (
                    <span
                      key={card.word}
                      className="max-w-full rounded-lg
                        bg-app-surface px-3 py-1.5
                        text-xs wrap-break-words text-app-text"
                    >
                      {card.word}
                    </span>
                  ))}

                  {deck.cards.length > 3 && (
                    <span className="px-2 py-1.5 text-xs text-app-muted">
                      +{deck.cards.length - 3}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleImport(deck)}
                  disabled={imported}
                  className={`mt-auto inline-flex min-h-12
                    items-center justify-center gap-2
                    rounded-xl border-0 px-4 py-3
                    text-sm font-medium transition-colors
                    ${
                      imported
                        ? "cursor-not-allowed bg-emerald-500/10 text-emerald-600"
                        : "bg-brand text-white hover:bg-brand-hover"
                    }`}
                >
                  {imported ? <Check size={18} /> : <Plus size={18} />}

                  {t(imported ? "library.imported" : "library.addDeck")}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}

export default Library;
