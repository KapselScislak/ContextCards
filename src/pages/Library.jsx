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
        sm:grid-cols-2 xl:grid-cols-3"
      >
        {LIBRARY_DECKS.map((deck) => {
          const Icon = CATEGORY_ICONS[deck.category];
          const imported = isImported(deck);

          return (
            <article
              key={deck.id}
              className="flex flex-col gap-4 rounded-2xl
                border border-solid border-app-border
                bg-app-surface p-5 shadow-sm"
            >
              <header
                className="flex items-center
                justify-between gap-3"
              >
                <div
                  className="flex size-12 items-center
                  justify-center rounded-xl
                  bg-brand/10 text-brand"
                >
                  <Icon size={24} />
                </div>

                <span
                  className="rounded-lg bg-brand/10
                  px-3 py-1 text-xs font-medium text-brand"
                >
                  {deck.level}
                </span>
              </header>

              <div>
                <h2 className="text-xl font-semibold text-app-text">
                  {deck.name}
                </h2>

                <p className="mt-1 text-sm text-app-muted">
                  {t(`languages.${deck.language}`)}
                  {" · "}
                  {t("cards.count")}: {deck.cards.length}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {deck.cards.slice(0, 3).map((card) => (
                  <span
                    key={card.word}
                    className="rounded-lg bg-app-bg
                      px-3 py-1.5 text-xs text-app-muted"
                  >
                    {card.word}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={() => handleImport(deck)}
                disabled={imported}
                className={`mt-auto inline-flex items-center
                justify-center gap-2 rounded-xl border-0
                px-4 py-3 text-sm font-medium transition-colors
                ${
                  imported
                    ? "cursor-not-allowed bg-emerald-500/10 text-emerald-600"
                    : "bg-brand text-white hover:bg-brand-hover"
                }`}
              >
                {imported ? <Check size={18} /> : <Plus size={18} />}

                {t(imported ? "library.imported" : "library.addDeck")}
              </button>
            </article>
          );
        })}
      </div>
    </>
  );
}

export default Library;
