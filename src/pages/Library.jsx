import { useTranslation } from "react-i18next";
import { Coffee, GraduationCap, MessagesSquare, BookOpen, Plus, Check } from "lucide-react";

import { LIBRARY_DECKS } from "../data/libraryDecks";
import { useDecks } from "../context/DecksContext";
import PageHeader from "../components/PageHeader";
import "../styles/collections.css";

const CATEGORY_ICONS = {
  everyday: Coffee,
  advanced: GraduationCap,
  phrasal: MessagesSquare,
  collocation: BookOpen,
};

function Library() {
  const { t } = useTranslation();
  const { decks, createDeck } = useDecks();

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
  }

  return (
    <>
      <PageHeader title={t("library.title")} description={t("library.description")} />
      <div className="collection-grid library-grid">
        {LIBRARY_DECKS.map((deck) => {
          const Icon = CATEGORY_ICONS[deck.category] || BookOpen;
          const imported = isImported(deck);

          return (
            <article key={deck.id} className="collection-card library-card">
              <header className="library-card-header">
                <span className="library-card-icon"><Icon size={28} /></span>
                <span className="collection-level">{deck.level}</span>
              </header>
              <div className="library-card-body">
                <h2>{deck.name}</h2>
                <div className="collection-meta">
                  <span>{t(`languages.${deck.language}`)}</span>
                  <span>{t("cards.count")}: {deck.cards.length}</span>
                </div>
                <div className="library-preview">
                  {deck.cards.slice(0, 3).map((card) => (
                    <span key={card.word} lang={deck.language}>{card.word}</span>
                  ))}
                  {deck.cards.length > 3 && (
                    <span className="library-preview-more">+{deck.cards.length - 3}</span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => handleImport(deck)}
                  disabled={imported}
                  className={imported ? "library-imported" : "primary-button library-import-button"}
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
